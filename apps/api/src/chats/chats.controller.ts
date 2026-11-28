import { Body, Controller, Delete, Get, Inject, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { AuthGuard } from '../auth/auth.guard';
import { ChatGateway } from './chat.gateway';
import { ChatsService } from './chats.service';

@Controller('api/chats')
@UseGuards(AuthGuard)
export class ChatsController {
  constructor(
    @Inject(ChatsService) private readonly chats: ChatsService,
    @Inject(ChatGateway) private readonly gateway: ChatGateway,
  ) {}

  @Get()
  list(@Req() request: Request) {
    return this.chats.list(request.auth!.userId);
  }

  @Post('direct')
  async direct(@Req() request: Request, @Body() body: unknown) {
    const chat = await this.chats.createDirect(request.auth!.userId, body);
    await this.gateway.joinChat(request.auth!.userId, chat.id);
    if (chat.peer) await this.gateway.joinChat(chat.peer.id, chat.id);
    return chat;
  }

  @Post('group')
  async group(@Req() request: Request, @Body() body: unknown) {
    const result = await this.chats.createGroup(request.auth!.userId, body);
    for (const memberId of result.memberIds) await this.gateway.joinChat(memberId, result.id);
    this.gateway.notifyChatRefresh(result.id);
    return this.chats.get(result.id, request.auth!.userId);
  }

  @Post('forward')
  async forward(@Req() request: Request, @Body() body: unknown) {
    const message = await this.chats.forward(request.auth!.userId, body);
    this.gateway.emitMessage(message);
    return message;
  }

  @Post('channel')
  async channel(@Req() request: Request, @Body() body: unknown) {
    const result = await this.chats.createChannel(request.auth!.userId, body);
    await this.gateway.joinChat(request.auth!.userId, result.id);
    return this.chats.get(result.id, request.auth!.userId);
  }

  @Get('discover')
  discover(@Req() request: Request, @Query('search') search = '') {
    return this.chats.discoverChannels(request.auth!.userId, search);
  }

  @Get('saved')
  async saved(@Req() request: Request) {
    const chat = await this.chats.getOrCreateSaved(request.auth!.userId);
    await this.gateway.joinChat(request.auth!.userId, chat.id);
    return chat;
  }

  @Get('search')
  search(@Req() request: Request, @Query('q') q = '') {
    return this.chats.searchMessages(request.auth!.userId, q);
  }

  @Get(':id/members')
  members(@Req() request: Request, @Param('id') id: string) {
    return this.chats.groupMembers(id, request.auth!.userId);
  }

  @Get(':id/pins')
  pins(@Req() request: Request, @Param('id') id: string) {
    return this.chats.listPins(id, request.auth!.userId);
  }

  @Post(':id/subscribe')
  async subscribe(@Req() request: Request, @Param('id') id: string) {
    const result = await this.chats.subscribe(request.auth!.userId, id);
    await this.gateway.joinChat(request.auth!.userId, id);
    this.gateway.notifyChatRefresh(id);
    return result;
  }

  @Delete(':id/subscribe')
  async unsubscribe(@Req() request: Request, @Param('id') id: string) {
    const result = await this.chats.unsubscribe(request.auth!.userId, id);
    this.gateway.notifyChatRefresh(id);
    await this.gateway.leaveChat(request.auth!.userId, id);
    return result;
  }

  @Post(':id/members')
  async addMembers(@Req() request: Request, @Param('id') id: string, @Body() body: unknown) {
    const result = await this.chats.addMembers(id, request.auth!.userId, body);
    for (const memberId of result.added) await this.gateway.joinChat(memberId, id);
    this.gateway.notifyChatRefresh(id);
    return this.chats.groupMembers(id, request.auth!.userId);
  }

  @Delete(':id/members/:userId')
  async removeMember(@Req() request: Request, @Param('id') id: string, @Param('userId') userId: string) {
    const result = await this.chats.removeMember(id, request.auth!.userId, userId);
    this.gateway.notifyChatRefresh(id);
    await this.gateway.leaveChat(userId, id);
    return result;
  }

  @Get(':id')
  get(@Req() request: Request, @Param('id') id: string) {
    return this.chats.get(id, request.auth!.userId);
  }

  @Get(':id/messages')
  messages(@Req() request: Request, @Param('id') id: string, @Query('cursor') cursor?: string, @Query('limit') limit?: string) {
    return this.chats.messages(id, request.auth!.userId, cursor, limit);
  }

  @Post(':id/messages')
  async send(@Req() request: Request, @Param('id') id: string, @Body() body: unknown) {
    const message = await this.chats.send(request.auth!.userId, id, body);
    this.gateway.emitMessage(message);
    return message;
  }

  @Post(':id/read')
  async read(@Req() request: Request, @Param('id') id: string, @Body() body: unknown) {
    const receipt = await this.chats.markRead(request.auth!.userId, id, body);
    this.gateway.server.to(`chat:${id}`).emit('chat:read', receipt);
    return receipt;
  }

  @Put(':id/draft')
  draft(@Req() request: Request, @Param('id') id: string, @Body('content') content = '') {
    return this.chats.saveDraft(request.auth!.userId, id, content);
  }
}
