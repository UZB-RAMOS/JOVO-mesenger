import {
  ArrowLeft, AtSign, Bell, BellOff, Bold, Bookmark, Check, CheckCheck, ChevronDown, CircleCheck, Code, Crown, Download, EyeOff, FileText, Flame, Forward, Info, Italic, Strikethrough, Timer, Type,
  LockKeyhole, LogOut, Mail, Menu, MessageCirclePlus, MoreVertical, Moon, Paperclip, Pencil, Pin, PinOff,
  Mic, MicOff, Megaphone, Phone, PhoneOff, Reply, Search, Send, Settings, Shield, Smile, Sun, Trash2,
  UserMinus, UserPlus, UserRound, Users, Video, X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { MAX_UPLOAD_BYTES, MEDIA_TTL_OPTIONS, type AttachmentDto, type ChannelDiscoveryDto, type ChatSummary, type GroupMemberDto, type MessageDto, type PinnedMessageDto, type PublicUser, type UploadMetaInput } from '@jovo/shared';
import { io, type Socket } from 'socket.io-client';
import { api, API_URL } from '../api';
import { RichText } from '../richtext';
import { useT } from '../i18n';
import { useAppStore } from '../store';
import { Avatar } from './Avatar';
import { AttachmentView } from './media/AttachmentView';
import { PhotoEditor } from './media/PhotoEditor';
import { RoundVideoRecorder, type RoundVideoResult } from './media/RoundVideoRecorder';
import { VideoEditor, type VideoEditResult } from './media/VideoEditor';
import { VoiceRecorder, type VoiceResult } from './media/VoiceRecorder';
import { compressImage } from '../media';

type ChatDetails = Pick<ChatSummary, 'id' | 'title' | 'username' | 'avatarUrl' | 'peer' | 'memberCount'> & {
  type: string;
  canPost?: boolean;
  draft?: { content: string; updatedAt: string } | null;
};
type MessagePage = { items: MessageDto[]; nextCursor: string | null };
type LocalMessage = MessageDto & { pending?: boolean; failed?: boolean };
type CallState = { callId: string; mode: 'audio' | 'video'; status: 'calling' | 'incoming' | 'connecting' | 'active'; caller: boolean };

const timeFormatter = new Intl.DateTimeFormat('uz-UZ', {
  hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Tashkent',
});
const UZ_MONTHS = [
  'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
  'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
];
// `uz-UZ` lokali ICU da "2026 M11 23" beradi, shuning uchun sana qo'lda yig'iladi.
const dayParts = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Tashkent',
});

function messageDay(value: string) {
  const date = new Date(value);
  const now = new Date();
  const key = (input: Date) => dayParts.format(input);
  if (key(date) === key(now)) return 'Bugun';
  if (key(date) === key(new Date(now.getTime() - 86_400_000))) return 'Kecha';
  const parts = key(date).split('-');
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  const label = `${day}-${UZ_MONTHS[month - 1] ?? month}`;
  return year === Number(key(now).slice(0, 4)) ? label : `${label} ${year}`;
}

export function Messenger() {
  const t = useT();
  const { accessToken, user, accounts, switchAccount, clearSession } = useAppStore();
  const [chats, setChats] = useState<ChatSummary[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeChat, setActiveChat] = useState<ChatDetails | null>(null);
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [composer, setComposer] = useState('');
  const [pendingAttachments, setPendingAttachments] = useState<AttachmentDto[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  // M37 media creation state: the editor queue, the two recorders, per-attachment
  // options (spoiler / self-destruct) and the caption placement.
  const [editQueue, setEditQueue] = useState<File[]>([]);
  const [recordingVoice, setRecordingVoice] = useState(false);
  const [roundOpen, setRoundOpen] = useState(false);
  const [attachmentMenuId, setAttachmentMenuId] = useState<string | null>(null);
  const [captionAbove, setCaptionAbove] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [lightbox, setLightbox] = useState<AttachmentDto | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [search, setSearch] = useState('');
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [newGroupOpen, setNewGroupOpen] = useState(false);
  const [newChannelOpen, setNewChannelOpen] = useState(false);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [addMembersOpen, setAddMembersOpen] = useState(false);
  const [groupMembers, setGroupMembers] = useState<GroupMemberDto[]>([]);
  const [pinnedMessages, setPinnedMessages] = useState<PinnedMessageDto[]>([]);
  const [forwardMsg, setForwardMsg] = useState<MessageDto | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [addAccountOpen, setAddAccountOpen] = useState(false);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [chatSearchOpen, setChatSearchOpen] = useState(false);
  const [messageSearch, setMessageSearch] = useState('');
  const [replyingTo, setReplyingTo] = useState<MessageDto | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [actionMessageId, setActionMessageId] = useState<string | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [formatOpen, setFormatOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [connected, setConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const [newMessageCount, setNewMessageCount] = useState(0);
  const [error, setError] = useState('');
  const [callState, setCallState] = useState<CallState | null>(null);
  const [micMuted, setMicMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const callStateRef = useRef<CallState | null>(null);
  const editDraftRef = useRef('');
  const socketRef = useRef<Socket | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const loadingOlderRef = useRef(false);
  const nearBottomRef = useRef(true);
  const prependAnchorRef = useRef<{ id: string; top: number } | null>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const callHandlersRef = useRef<{ prepare: (callId: string) => Promise<RTCPeerConnection>; end: () => void; cancelEdit: () => void }>({
    prepare: async () => { throw new Error('Qo‘ng‘iroq hali tayyor emas'); }, end: () => undefined, cancelEdit: () => undefined,
  });

  useEffect(() => { callStateRef.current = callState; }, [callState]);

  async function preparePeerConnection(callId: string) {
    const state = callStateRef.current;
    if (!state) throw new Error('Qo‘ng‘iroq holati topilmadi');
    if (peerConnectionRef.current) return peerConnectionRef.current;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: state.mode === 'video' });
    localStreamRef.current = stream;
    if (localVideoRef.current) localVideoRef.current.srcObject = stream;
    const configuredIceServers: RTCIceServer[] = [{ urls: 'stun:stun.l.google.com:19302' }];
    const pc = new RTCPeerConnection({ iceServers: configuredIceServers });
    peerConnectionRef.current = pc;
    for (const track of stream.getTracks()) pc.addTrack(track, stream);
    pc.onicecandidate = (event) => { if (event.candidate) socketRef.current?.emit('call:signal', { callId, kind: 'ice', data: event.candidate }); };
    pc.ontrack = (event) => {
      const remoteStream = event.streams[0];
      if (remoteVideoRef.current && remoteStream) remoteVideoRef.current.srcObject = remoteStream;
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'connected') setCallState((current) => current ? { ...current, status: 'active' } : current);
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') cleanupCall();
    };
    return pc;
  }

  function cleanupCall() {
    peerConnectionRef.current?.close();
    peerConnectionRef.current = null;
    localStreamRef.current?.getTracks().forEach((track) => track.stop());
    localStreamRef.current = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    setCallState(null);
    setMicMuted(false);
    setCameraOff(false);
  }

  async function startCall(mode: 'audio' | 'video') {
    if (!activeChat || !activeId || !socketRef.current || !connected || !navigator.mediaDevices?.getUserMedia) {
      setError('Bu brauzerda media qo‘ng‘iroq mavjud emas');
      return;
    }
    try {
      const response = await new Promise<{ ok?: boolean; callId?: string; error?: string }>((resolve) => {
        socketRef.current!.timeout(8000).emit('call:initiate', { chatId: activeId, mode }, (timeout: Error | null, result: { ok?: boolean; callId?: string; error?: string }) => resolve(timeout ? { error: 'Server javob bermadi' } : result));
      });
      if (!response.ok || !response.callId) throw new Error(response.error === 'Band' ? 'Siz yoki suhbatdoshingiz hozir band' : response.error ?? 'Qo‘ng‘iroq boshlanmadi');
      const nextCall = { callId: response.callId, mode, status: 'calling' as const, caller: true };
      callStateRef.current = nextCall;
      setCallState(nextCall);
      await preparePeerConnection(response.callId);
    } catch (caught) {
      cleanupCall();
      setError(caught instanceof Error && caught.name === 'NotAllowedError' ? 'Mikrofon yoki kamera ruxsati berilmadi' : caught instanceof Error ? caught.message : 'Qo‘ng‘iroq boshlanmadi');
    }
  }

  async function acceptCall() {
    const state = callStateRef.current;
    if (!state || !socketRef.current) return;
    try {
      await preparePeerConnection(state.callId);
      socketRef.current.emit('call:accept', { callId: state.callId });
      const nextCall = { ...state, status: 'connecting' as const };
      callStateRef.current = nextCall;
      setCallState(nextCall);
    } catch (caught) {
      socketRef.current.emit('call:reject', { callId: state.callId });
      cleanupCall();
      setError(caught instanceof Error && caught.name === 'NotAllowedError' ? 'Mikrofon yoki kamera ruxsati berilmadi' : 'Qo‘ng‘iroqqa ulanib bo‘lmadi');
    }
  }

  function endCall() {
    const state = callStateRef.current;
    if (state) socketRef.current?.emit(state.caller && state.status === 'calling' ? 'call:reject' : 'call:end', { callId: state.callId });
    cleanupCall();
  }

  const loadChats = useCallback(async () => {
    try {
      const result = await api<ChatSummary[]>('/api/chats');
      setChats(result);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Suhbatlar yuklanmadi');
    } finally {
      setLoadingChats(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadChats(), 0);
    return () => window.clearTimeout(timer);
  }, [loadChats]);

  useEffect(() => {
    const socket = io(API_URL, { auth: { token: accessToken }, transports: ['websocket', 'polling'] });
    socketRef.current = socket;
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('chat:refresh', () => void loadChats());
    socket.on('chat:pins', (payload: { chatId: string; pinned: PinnedMessageDto[] }) => {
      if (payload.chatId === activeIdRef.current) setPinnedMessages(payload.pinned);
    });
    socket.on('message:created', (incoming: MessageDto) => {
      if (incoming.chatId === activeIdRef.current) {
        const shouldFollow = nearBottomRef.current;
        setMessages((current) => {
          const existing = current.findIndex((item) => item.id === incoming.id || item.clientMessageId === incoming.clientMessageId);
          if (existing >= 0) return current.map((item, index) => index === existing ? incoming : item);
          return [...current, incoming];
        });
        if (shouldFollow) window.requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }));
        else if (incoming.senderId !== user!.id) setNewMessageCount((count) => count + 1);
      }
      if (
        incoming.senderId !== user!.id &&
        useAppStore.getState().notificationsEnabled &&
        typeof Notification !== 'undefined' &&
        Notification.permission === 'granted' &&
        (incoming.chatId !== activeIdRef.current || document.hidden)
      ) {
        try {
          const note = new Notification(incoming.sender.displayName, {
            body: incoming.content || 'Biriktirma yubordi',
            icon: '/logo.svg',
            tag: incoming.chatId,
          });
          note.onclick = () => { window.focus(); note.close(); };
        } catch { /* notifications may be unavailable */ }
      }
      void loadChats();
    });
    const replaceMessage = (incoming: MessageDto) => {
      if (incoming.chatId === activeIdRef.current) {
        setMessages((current) => current.map((item) => item.id === incoming.id ? incoming : item));
      }
    };
    socket.on('message:edited', (incoming: MessageDto) => { replaceMessage(incoming); void loadChats(); });
    socket.on('message:deleted', (incoming: MessageDto) => { replaceMessage(incoming); void loadChats(); });
    socket.on('message:reactionAdded', replaceMessage);
    socket.on('message:reactionRemoved', replaceMessage);
    socket.on('chat:typing', (payload: { chatId: string; userId: string; active: boolean }) => {
      if (payload.chatId === activeIdRef.current && payload.userId !== user!.id) setTyping(payload.active);
    });
    socket.on('chat:read', (payload: { chatId: string }) => {
      if (payload.chatId === activeIdRef.current) setMessages((current) => [...current]);
    });
    socket.on('call:incoming', (payload: { callId: string; chatId: string; mode: 'audio' | 'video' }) => {
      const nextCall = { callId: payload.callId, mode: payload.mode, status: 'incoming' as const, caller: false };
      callStateRef.current = nextCall;
      setCallState(nextCall);
    });
    socket.on('call:accepted', async (payload: { callId: string }) => {
      if (callStateRef.current?.callId !== payload.callId) return;
      try {
        const pc = await callHandlersRef.current.prepare(payload.callId);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('call:signal', { callId: payload.callId, kind: 'offer', data: offer });
        setCallState((state) => state ? { ...state, status: 'connecting' } : state);
      } catch (caught) { setError(caught instanceof Error ? caught.message : 'Qo‘ng‘iroq ulanmagan'); callHandlersRef.current.end(); }
    });
    socket.on('call:signal', async (payload: { callId: string; kind: 'offer' | 'answer' | 'ice'; data: any }) => {
      if (callStateRef.current?.callId !== payload.callId) return;
      try {
        const pc = peerConnectionRef.current ?? await callHandlersRef.current.prepare(payload.callId);
        if (payload.kind === 'offer') {
          await pc.setRemoteDescription(payload.data);
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit('call:signal', { callId: payload.callId, kind: 'answer', data: answer });
          setCallState((state) => state ? { ...state, status: 'connecting' } : state);
        } else if (payload.kind === 'answer') await pc.setRemoteDescription(payload.data);
        else await pc.addIceCandidate(payload.data);
      } catch (caught) { setError(caught instanceof Error ? caught.message : 'Qo‘ng‘iroq signali xato'); callHandlersRef.current.end(); }
    });
    socket.on('call:ended', () => cleanupCall());
    socket.on('call:timeout', () => { setError('Qo‘ng‘iroqqa javob berilmadi'); cleanupCall(); });
    socket.on('connect_error', () => setError('Real-time aloqa uzildi. Qayta ulanmoqda…'));
    return () => { socket.disconnect(); socketRef.current = null; };
  }, [accessToken, loadChats, user]);

  useEffect(() => {
    if (!activeId) return;
    const timer = window.setTimeout(() => {
      void api(`/api/chats/${activeId}/draft`, {
        method: 'PUT',
        body: JSON.stringify({ content: composer }),
      }).catch(() => undefined);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [activeId, composer]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape') {
        if (editingId || replyingTo) callHandlersRef.current.cancelEdit();
        setSideMenuOpen(false);
        setEmojiOpen(false);
        setChatSearchOpen(false);
        setInfoOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingId, replyingTo]);

  async function selectChat(chatId: string) {
    activeIdRef.current = chatId;
    setActiveId(chatId);
    setTyping(false);
    setInfoOpen(false);
    setChatSearchOpen(false);
    setMessageSearch('');
    setReplyingTo(null);
    setEditingId(null);
    setActionMessageId(null);
    setMessages([]);
    setPinnedMessages([]);
    setNewMessageCount(0);
    nearBottomRef.current = true;
    setLoadingMessages(true);
    setError('');
    const localDraft = localStorage.getItem(`jovo-draft:${chatId}`) ?? '';
    setComposer(localDraft);
    try {
      const [chat, page] = await Promise.all([
        api<ChatDetails>(`/api/chats/${chatId}`),
        api<MessagePage>(`/api/chats/${chatId}/messages?limit=40`),
      ]);
      setActiveChat(chat);
      setComposer(chat.draft?.content ?? localDraft);
      setMessages(page.items);
      setNextCursor(page.nextCursor);
      const last = page.items.at(-1);
      if (last && last.senderId !== user!.id) {
        socketRef.current?.emit('chat:read', { chatId, messageId: last.id });
      }
      window.requestAnimationFrame(() => {
        if (activeIdRef.current === chatId) {
          scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'instant' });
          nearBottomRef.current = true;
        }
      });
      void loadChats();
      void loadPins(chatId);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Xabarlar yuklanmadi');
    } finally {
      setLoadingMessages(false);
    }
  }

  async function loadOlder() {
    if (!activeId || !nextCursor || loadingOlderRef.current) return;
    const container = scrollRef.current;
    if (!container) return;
    loadingOlderRef.current = true;
    const firstMessage = container.querySelector<HTMLElement>('[data-message-id]');
    prependAnchorRef.current = firstMessage ? { id: firstMessage.dataset.messageId!, top: firstMessage.getBoundingClientRect().top } : null;
    setLoadingMessages(true);
    try {
      const page = await api<MessagePage>(`/api/chats/${activeId}/messages?limit=40&cursor=${encodeURIComponent(nextCursor)}`);
      setMessages((current) => {
        const existing = new Set(current.map((item) => item.id));
        return [...page.items.filter((item) => !existing.has(item.id)), ...current];
      });
      setNextCursor(page.nextCursor);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Xabarlar yuklanmadi');
    } finally { setLoadingMessages(false); loadingOlderRef.current = false; }
  }

  useEffect(() => {
    const container = scrollRef.current;
    const anchor = prependAnchorRef.current;
    if (!container || !anchor) return;
    const element = container.querySelector<HTMLElement>(`[data-message-id="${CSS.escape(anchor.id)}"]`);
    if (element) container.scrollTop += element.getBoundingClientRect().top - anchor.top;
    prependAnchorRef.current = null;
  }, [messages]);

  function handleMessageScroll() {
    const container = scrollRef.current;
    if (!container) return;
    const distance = container.scrollHeight - container.clientHeight - container.scrollTop;
    nearBottomRef.current = distance < 90;
    if (nearBottomRef.current) setNewMessageCount(0);
    if (container.scrollTop < 100 && nextCursor && !loadingOlderRef.current) void loadOlder();
  }

  function updateComposer(value: string) {
    setComposer(value);
    if (!activeId) return;
    localStorage.setItem(`jovo-draft:${activeId}`, value);
    socketRef.current?.emit('chat:typing', { chatId: activeId, active: Boolean(value) });
    if (typingTimer.current) clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => socketRef.current?.emit('chat:typing', { chatId: activeId, active: false }), 1400);
  }

  function wrapSelection(mark: string) {
    const ta = composerRef.current;
    if (!ta) return;
    const start = ta.selectionStart ?? composer.length;
    const end = ta.selectionEnd ?? composer.length;
    const selected = composer.slice(start, end) || 'matn';
    updateComposer(composer.slice(0, start) + mark + selected + mark + composer.slice(end));
    window.setTimeout(() => { ta.focus(); ta.setSelectionRange(start + mark.length, start + mark.length + selected.length); }, 0);
  }

  /** Uploads one file; `meta` carries the M37 media metadata as text fields. */
  function uploadOne(file: File, meta: UploadMetaInput = {}): Promise<AttachmentDto> {
    return new Promise((resolve, reject) => {
      const form = new FormData();
      form.append('file', file);
      for (const [key, value] of Object.entries(meta)) {
        if (value === undefined || value === null) continue;
        form.append(key, Array.isArray(value) ? JSON.stringify(value) : String(value));
      }
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${API_URL}/api/uploads`);
      const token = useAppStore.getState().accessToken;
      if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.withCredentials = true;
      xhr.upload.onprogress = (e) => { if (e.lengthComputable) setUploadProgress(Math.round((e.loaded / e.total) * 100)); };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try { resolve(JSON.parse(xhr.responseText) as AttachmentDto); } catch { reject(new Error('Javob xatosi')); }
        } else {
          let msg = 'Fayl yuklanmadi';
          try { msg = (JSON.parse(xhr.responseText) as { message?: string }).message ?? msg; } catch { /* keep default */ }
          reject(new Error(msg));
        }
      };
      xhr.onerror = () => reject(new Error('Tarmoq xatosi'));
      xhr.send(form);
    });
  }

  /** Uploads straight away, without an editor step. */
  async function attachNow(file: File, meta: UploadMetaInput = {}) {
    if (file.size > MAX_UPLOAD_BYTES) { setError('Fayl hajmi 25 MB dan oshmasligi kerak'); return; }
    setError('');
    setUploading(true);
    setUploadProgress(0);
    try {
      const attachment = await uploadOne(file, meta);
      setPendingAttachments((current) => [...current, attachment]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Fayl yuklanmadi');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }

  const editableFile = (file: File) =>
    (file.type.startsWith('image/') && file.type !== 'image/gif') || file.type.startsWith('video/');

  /**
   * Photos and videos go through the editor queue first (crop/draw, trim/mute/
   * cover); a GIF, an audio file or a document is attached directly.
   */
  function handleFiles(files: File[]) {
    if (!files.length) return;
    const tooBig = files.filter((file) => file.size > MAX_UPLOAD_BYTES);
    if (tooBig.length) setError('Fayl hajmi 25 MB dan oshmasligi kerak');
    const accepted = files.filter((file) => file.size <= MAX_UPLOAD_BYTES);
    const toEdit = accepted.filter(editableFile);
    const direct = accepted.filter((file) => !editableFile(file));
    if (toEdit.length) setEditQueue((current) => [...current, ...toEdit]);
    void (async () => {
      for (const file of direct) {
        // A GIF is an animation, not a still photo.
        await attachNow(file, file.type === 'image/gif' ? { mediaRole: 'ANIMATION' } : {});
      }
    })();
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function shiftEditQueue() {
    setEditQueue((current) => current.slice(1));
  }

  async function onPhotoEdited(file: File) {
    shiftEditQueue();
    await attachNow(file, await imageSize(file));
  }

  /** Reads the final pixel size so the bubble can reserve the right space. */
  async function imageSize(file: File): Promise<{ width?: number; height?: number }> {
    try {
      const url = URL.createObjectURL(file);
      const size = await new Promise<{ width: number; height: number }>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = () => reject(new Error('o‘lcham o‘qilmadi'));
        image.src = url;
      });
      URL.revokeObjectURL(url);
      return size;
    } catch {
      return {};
    }
  }

  async function onVideoEdited(file: File, result: VideoEditResult) {
    shiftEditQueue();
    let coverId: string | undefined;
    if (result.coverFile) {
      try {
        const cover = await uploadOne(result.coverFile, { mediaRole: 'COVER' });
        coverId = cover.id;
      } catch { /* a missing cover must not block the video */ }
    }
    await attachNow(file, {
      ...(result.durationMs ? { durationMs: result.durationMs } : {}),
      ...(result.width ? { width: result.width } : {}),
      ...(result.height ? { height: result.height } : {}),
      ...(result.trimStartMs !== null ? { trimStartMs: result.trimStartMs } : {}),
      ...(result.trimEndMs !== null ? { trimEndMs: result.trimEndMs } : {}),
      ...(result.mutedAudio ? { mutedAudio: true } : {}),
      ...(coverId ? { coverId } : {}),
    });
  }

  async function onVoiceRecorded(result: VoiceResult) {
    setRecordingVoice(false);
    await attachNow(result.file, { mediaRole: 'VOICE', durationMs: result.durationMs, waveform: result.waveform });
  }

  async function onRoundRecorded(result: RoundVideoResult) {
    setRoundOpen(false);
    await attachNow(result.file, {
      mediaRole: 'VIDEO_NOTE',
      durationMs: result.durationMs,
      width: result.width,
      height: result.height,
    });
  }

  /** Spoiler and self-destruct are changed on the server while unsent. */
  async function patchPending(id: string, meta: UploadMetaInput) {
    try {
      const updated = await api<AttachmentDto>(`/api/uploads/${id}`, { method: 'PATCH', body: JSON.stringify(meta) });
      setPendingAttachments((current) => current.map((item) => (item.id === id ? updated : item)));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Sozlama saqlanmadi');
    }
  }

  async function sendMessage(event: FormEvent) {
    event.preventDefault();
    const content = composer.trim();
    if ((!content && pendingAttachments.length === 0) || !activeId || !activeChat || !socketRef.current) return;
    if (editingId) {
      if (savingEdit) return;
      setSavingEdit(true);
      try {
        await api<MessageDto>(`/api/messages/${editingId}`, { method: 'PATCH', body: JSON.stringify({ content }) });
        setComposer('');
        setEditingId(null);
        localStorage.removeItem(`jovo-draft:${activeId}`);
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : 'Xabar tahrirlanmadi');
      } finally {
        setSavingEdit(false);
      }
      return;
    }
    const clientMessageId = crypto.randomUUID();
    const attachments = pendingAttachments;
    const attachmentIds = attachments.map((a) => a.id);
    const pending: LocalMessage = {
      id: `pending-${clientMessageId}`, clientMessageId, chatId: activeId, senderId: user!.id, content,
      createdAt: new Date().toISOString(), editedAt: null, deletedAt: null, forwardedFrom: null, sender: user!, pending: true,
      captionAbove: captionAbove && attachments.length > 0,
      replyTo: replyingTo ? { id: replyingTo.id, content: replyingTo.content, sender: replyingTo.sender } : null,
      reactions: [], attachments,
    };
    setMessages((current) => [...current, pending]);
    const sendCaptionAbove = captionAbove && attachments.length > 0;
    setComposer('');
    setReplyingTo(null);
    setPendingAttachments([]);
    setCaptionAbove(false);
    setAttachmentMenuId(null);
    localStorage.removeItem(`jovo-draft:${activeId}`);
    socketRef.current.emit('chat:typing', { chatId: activeId, active: false });
    socketRef.current.timeout(8000).emit(
      'message:send',
      { chatId: activeId, clientMessageId, content, ...(replyingTo ? { replyToId: replyingTo.id } : {}), ...(attachmentIds.length ? { attachmentIds } : {}), ...(sendCaptionAbove ? { captionAbove: true } : {}) },
      (timeoutError: Error | null, response: { ok?: boolean; message?: MessageDto; error?: string }) => {
        if (timeoutError || !response?.ok || !response.message) {
          setMessages((current) => current.map((item) => item.clientMessageId === clientMessageId ? { ...item, pending: false, failed: true } : item));
          setError(response?.error ?? 'Xabar yuborilmadi. Aloqani tekshiring.');
          return;
        }
        setMessages((current) => current.map((item) => item.clientMessageId === clientMessageId ? response.message! : item));
      },
    );
    window.setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 20);
  }

  function startReply(message: MessageDto) {
    setReplyingTo(message);
    setEditingId(null);
    setActionMessageId(null);
    window.setTimeout(() => composerRef.current?.focus(), 0);
  }

  function startEdit(message: MessageDto) {
    editDraftRef.current = composer;
    setEditingId(message.id);
    setReplyingTo(null);
    setActionMessageId(null);
    setComposer(message.content);
    window.setTimeout(() => composerRef.current?.focus(), 0);
  }

  function cancelComposerAction() {
    setReplyingTo(null);
    if (editingId) setComposer(editDraftRef.current);
    setEditingId(null);
  }

  callHandlersRef.current = { prepare: preparePeerConnection, end: endCall, cancelEdit: cancelComposerAction };

  async function deleteMessage(message: MessageDto) {
    setActionMessageId(null);
    if (!window.confirm(t.deleteConfirm)) return;
    try {
      await api<MessageDto>(`/api/messages/${message.id}`, { method: 'DELETE' });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Xabar o‘chirilmadi');
    }
  }

  async function toggleReaction(message: MessageDto, emoji: string) {
    setActionMessageId(null);
    const active = message.reactions.some((reaction) => reaction.emoji === emoji && reaction.userIds.includes(user!.id));
    try {
      await api<MessageDto>(`/api/messages/${message.id}/reactions${active ? `/${encodeURIComponent(emoji)}` : ''}`, {
        method: active ? 'DELETE' : 'POST',
        ...(active ? {} : { body: JSON.stringify({ emoji }) }),
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Reaksiya saqlanmadi');
    }
  }

  async function startChat(person: PublicUser) {
    try {
      const chat = await api<ChatDetails>('/api/chats/direct', { method: 'POST', body: JSON.stringify({ userId: person.id }) });
      setNewChatOpen(false);
      await loadChats();
      await selectChat(chat.id);
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Suhbat ochilmadi'); }
  }

  async function createGroup(title: string, memberIds: string[]) {
    const chat = await api<ChatDetails>('/api/chats/group', { method: 'POST', body: JSON.stringify({ title, memberIds }) });
    setNewGroupOpen(false);
    await loadChats();
    await selectChat(chat.id);
  }

  async function createChannel(title: string, username: string) {
    const chat = await api<ChatDetails>('/api/chats/channel', { method: 'POST', body: JSON.stringify({ title, ...(username ? { username } : {}) }) });
    setNewChannelOpen(false);
    await loadChats();
    await selectChat(chat.id);
  }

  async function subscribeChannel(chatId: string) {
    await api(`/api/chats/${chatId}/subscribe`, { method: 'POST' });
    setDiscoverOpen(false);
    await loadChats();
    await selectChat(chatId);
  }

  async function unsubscribeChannel() {
    if (!activeId) return;
    try {
      await api(`/api/chats/${activeId}/subscribe`, { method: 'DELETE' });
      setActiveId(null); setActiveChat(null); activeIdRef.current = null;
      await loadChats();
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Amal bajarilmadi'); }
  }

  async function openSaved() {
    setSideMenuOpen(false);
    try {
      const chat = await api<ChatDetails>('/api/chats/saved');
      await loadChats();
      await selectChat(chat.id);
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Ochilmadi'); }
  }

  async function saveMessage(message: MessageDto) {
    setActionMessageId(null);
    try {
      const saved = await api<ChatDetails>('/api/chats/saved');
      await api('/api/chats/forward', { method: 'POST', body: JSON.stringify({ messageId: message.id, toChatId: saved.id }) });
      await loadChats();
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Saqlanmadi'); }
  }

  async function enableNotifications(): Promise<boolean> {
    if (typeof Notification === 'undefined') { setError('Brauzeringiz bildirishnomalarni qo‘llab-quvvatlamaydi'); return false; }
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') { setError('Bildirishnomalar brauzer sozlamalarida bloklangan. Sayt ruxsatlaridan yoqing.'); return false; }
    const result = await Notification.requestPermission();
    if (result !== 'granted') setError('Bildirishnomalarga ruxsat berilmadi');
    return result === 'granted';
  }

  const loadGroupMembers = useCallback(async (chatId: string) => {
    try { setGroupMembers(await api<GroupMemberDto[]>(`/api/chats/${chatId}/members`)); }
    catch { setGroupMembers([]); }
  }, []);

  async function addGroupMembers(ids: string[]) {
    if (!activeId) return;
    const members = await api<GroupMemberDto[]>(`/api/chats/${activeId}/members`, { method: 'POST', body: JSON.stringify({ memberIds: ids }) });
    setGroupMembers(members);
    setAddMembersOpen(false);
  }

  async function removeGroupMember(targetId: string) {
    if (!activeId) return;
    try {
      await api(`/api/chats/${activeId}/members/${targetId}`, { method: 'DELETE' });
      if (targetId === user!.id) {
        setInfoOpen(false); setActiveId(null); setActiveChat(null); activeIdRef.current = null;
        await loadChats();
      } else {
        await loadGroupMembers(activeId);
      }
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Amal bajarilmadi'); }
  }

  const loadPins = useCallback(async (chatId: string) => {
    try { setPinnedMessages(await api<PinnedMessageDto[]>(`/api/chats/${chatId}/pins`)); }
    catch { setPinnedMessages([]); }
  }, []);

  async function togglePin(message: MessageDto) {
    const pinned = pinnedMessages.some((p) => p.messageId === message.id);
    setActionMessageId(null);
    try { await api(`/api/messages/${message.id}/pin`, { method: pinned ? 'DELETE' : 'POST' }); }
    catch (caught) { setError(caught instanceof Error ? caught.message : 'Amal bajarilmadi'); }
  }

  async function doForward(toChatId: string) {
    if (!forwardMsg) return;
    try {
      await api('/api/chats/forward', { method: 'POST', body: JSON.stringify({ messageId: forwardMsg.id, toChatId }) });
      setForwardMsg(null);
      await loadChats();
      await selectChat(toChatId);
    } catch (caught) { setError(caught instanceof Error ? caught.message : 'Yo‘naltirilmadi'); }
  }

  async function logout() {
    try { await api('/api/auth/logout', { method: 'POST' }); } catch { /* local session still clears */ }
    socketRef.current?.disconnect();
    clearSession();
  }

  const visibleChats = useMemo(() => chats.filter((chat) => {
    const matchesSearch = chat.title.toLowerCase().includes(search.toLowerCase()) || chat.peer?.username.includes(search.toLowerCase());
    return matchesSearch && (filter === 'all' || chat.unreadCount > 0);
  }), [chats, search, filter]);

  const visibleMessages = useMemo(() => {
    const query = messageSearch.trim().toLocaleLowerCase();
    return query ? messages.filter((message) => message.content.toLocaleLowerCase().includes(query)) : messages;
  }, [messageSearch, messages]);

  useEffect(() => {
    if (!(infoOpen && activeChat?.type === 'GROUP' && activeId)) return;
    const timer = window.setTimeout(() => void loadGroupMembers(activeId), 0);
    return () => window.clearTimeout(timer);
  }, [infoOpen, activeChat?.type, activeId, loadGroupMembers]);

  const myRole = groupMembers.find((m) => m.userId === user?.id)?.role;
  const canManage = myRole === 'OWNER' || myRole === 'ADMIN';

  useEffect(() => {
    const total = chats.reduce((sum, chat) => sum + chat.unreadCount, 0);
    document.title = total > 0 ? `(${total}) JOVO Messenger` : 'JOVO Messenger';
  }, [chats]);

  return (
    <main className={`messenger-shell ${activeId ? 'mobile-chat-open' : ''} ${infoOpen ? 'info-open' : ''}`}>
      <aside className="chat-sidebar">
        <header className="sidebar-header">
          <button className="header-icon" onClick={() => setSideMenuOpen(true)} aria-label={t.menu}><Menu size={23}/></button>
          <div className="sidebar-brand"><img src="/logo.svg" alt=""/><strong>JOVO</strong></div>
          <button className="header-icon" onClick={() => setNewChatOpen(true)} aria-label={t.newChat}><MessageCirclePlus size={22}/></button>
        </header>
        <label className="search-box"><Search size={18}/><input ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`${t.search}…`} /><span className="search-hint">Ctrl K</span></label>
        <div className="filter-row">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>{t.all}<span>{chats.length}</span></button>
          <button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>{t.unread}<span>{chats.filter((chat) => chat.unreadCount).length}</span></button>
        </div>
        <div className="chat-list">
          {loadingChats && [1,2,3,4].map((item) => <div className="chat-skeleton" key={item}><i/><div><b/><span/></div></div>)}
          {!loadingChats && visibleChats.map((chat) => (
            <button key={chat.id} className={`chat-item ${activeId === chat.id ? 'active' : ''}`} onClick={() => void selectChat(chat.id)}>
              <Avatar name={chat.title} src={chat.avatarUrl} />
              <span className="chat-copy"><span className="chat-line"><strong>{chat.title}</strong><time>{chat.lastMessage ? timeFormatter.format(new Date(chat.lastMessage.createdAt)) : ''}</time></span><span className="chat-line preview"><span>{chat.lastMessage?.senderId === user!.id ? 'Siz: ' : ''}{chat.lastMessage?.content ?? `@${chat.peer?.username}`}</span>{chat.unreadCount > 0 && <b>{chat.unreadCount > 99 ? '99+' : chat.unreadCount}</b>}</span></span>
            </button>
          ))}
          {!loadingChats && visibleChats.length === 0 && <div className="empty-list"><MessageCirclePlus size={32}/><strong>{t.noChats}</strong><p>{t.noChatsHint}</p><button onClick={() => setNewChatOpen(true)}>{t.newChat}</button></div>}
        </div>
        <div className="connection-state"><span className={connected ? 'connected' : ''}/>{connected ? 'Real-time aloqa faol' : 'Qayta ulanmoqda…'}</div>

        {sideMenuOpen && <>
          <button className="drawer-scrim" aria-label={t.close} onClick={() => setSideMenuOpen(false)}/>
          <section className="side-drawer" aria-label={t.menu}>
            <header>
              <Avatar name={user!.displayName} src={user!.avatarUrl} size="lg"/>
              <button className="header-icon" onClick={() => setSideMenuOpen(false)} aria-label={t.close}><X size={20}/></button>
              <strong>{user!.displayName}</strong>
              <span>@{user!.username}</span>
            </header>
            <div className="account-switcher">
              <span className="drawer-label">{t.accounts}</span>
              {accounts.map((account) => <button key={account.user.id} className={account.user.id === user!.id ? 'active' : ''} onClick={() => {
                setSideMenuOpen(false);
                // Tokens are not persisted, so after a reload another account
                // needs a fresh sign-in instead of a silent, broken switch.
                if (account.user.id !== user!.id && !switchAccount(account.user.id)) {
                  setError(`@${account.user.username} akkauntiga qaytadan kiring`);
                  setAddAccountOpen(true);
                }
              }}>
                <Avatar name={account.user.displayName} src={account.user.avatarUrl}/>
                <span><strong>{account.user.displayName}</strong><small>@{account.user.username}</small></span>
                {account.user.id === user!.id && <CircleCheck size={18}/>} 
              </button>)}
              <button className="add-account-button" onClick={() => { setSideMenuOpen(false); setAddAccountOpen(true); }}><UserPlus size={20}/><span>{t.addAccount}</span></button>
            </div>
            <div className="drawer-separator"/>
            <button onClick={() => { setSideMenuOpen(false); setNewChatOpen(true); }}><MessageCirclePlus size={21}/>{t.newChat}</button>
            <button onClick={() => { setSideMenuOpen(false); setNewGroupOpen(true); }}><Users size={21}/>Yangi guruh</button>
            <button onClick={() => { setSideMenuOpen(false); setNewChannelOpen(true); }}><Megaphone size={21}/>Yangi kanal</button>
            <button onClick={() => { setSideMenuOpen(false); setDiscoverOpen(true); }}><Search size={21}/>Kanal topish</button>
            <button onClick={() => void openSaved()}><Bookmark size={21}/>Saqlangan xabarlar</button>
            <button onClick={() => { setSideMenuOpen(false); setSettingsOpen(true); }}><Settings size={21}/>{t.settings}</button>
            {activeChat && <button onClick={() => { setSideMenuOpen(false); setInfoOpen(true); }}><UserRound size={21}/>{t.profile}</button>}
            <div className="drawer-separator"/>
            <button className="drawer-logout" onClick={() => void logout()}><LogOut size={21}/>{t.logout}</button>
          </section>
        </>}
      </aside>

      <section className="conversation">
        {!activeChat ? <div className="conversation-empty"><div className="empty-orbit"><img src="/logo.svg" alt="" /></div><h2>{t.chooseChat}</h2><p>{t.chooseChatHint}</p><button onClick={() => setNewChatOpen(true)}><MessageCirclePlus size={18}/>{t.newChat}</button></div> : <>
          <header className="conversation-header">
            <button className="mobile-back" onClick={() => { setActiveId(null); setActiveChat(null); activeIdRef.current = null; }} aria-label="Orqaga"><ArrowLeft size={22}/></button>
            <button className="profile-trigger" onClick={() => setInfoOpen((value) => !value)} aria-label={t.info}>
              <Avatar name={activeChat.title} src={activeChat.avatarUrl}/>
              <span className="conversation-person"><strong>{activeChat.title}</strong><span>{typing ? t.typing : activeChat.type === 'CHANNEL' ? `${activeChat.memberCount} obunachi${activeChat.username ? ` · @${activeChat.username}` : ''}` : activeChat.type === 'GROUP' ? `${activeChat.memberCount} a’zo` : `@${activeChat.peer?.username} · ${t.online}`}</span></span>
            </button>
            <div className="conversation-actions">
              <button onClick={() => void startCall('audio')} aria-label="Ovozli qo‘ng‘iroq"><Phone size={19}/></button>
              <button onClick={() => void startCall('video')} aria-label="Video qo‘ng‘iroq"><Video size={19}/></button>
              <button className={chatSearchOpen ? 'active' : ''} onClick={() => { setChatSearchOpen((value) => !value); setMessageSearch(''); }} aria-label={t.searchMessages}><Search size={21}/></button>
              <button className={infoOpen ? 'active' : ''} onClick={() => setInfoOpen((value) => !value)} aria-label={t.info}><Info size={21}/></button>
            </div>
          </header>
          {chatSearchOpen && <div className="chat-search-bar"><Search size={18}/><input autoFocus value={messageSearch} onChange={(event) => setMessageSearch(event.target.value)} placeholder={t.searchMessages}/><span>{messageSearch ? `${visibleMessages.length} ${t.results}` : ''}</span><button onClick={() => { setChatSearchOpen(false); setMessageSearch(''); }} aria-label={t.close}><X size={18}/></button></div>}
          {error && <div className="inline-error"><span>{error}</span><button onClick={() => setError('')}><X size={16}/></button></div>}
          {pinnedMessages.length > 0 && <button className="pinned-bar" onClick={() => document.getElementById(`message-${pinnedMessages[0]!.messageId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
            <Pin size={16}/>
            <span className="pinned-meta"><strong>Qadalgan xabar{pinnedMessages.length > 1 ? ` · ${pinnedMessages.length}` : ''}</strong><small>{pinnedMessages[0]!.content || 'Biriktirma'}</small></span>
          </button>}
          <div
            className={`message-scroll ${dragOver ? 'drag-over' : ''}`}
            ref={scrollRef}
            onScroll={handleMessageScroll}
            onDragOver={(event) => { if (event.dataTransfer.types.includes('Files')) { event.preventDefault(); setDragOver(true); } }}
            onDragLeave={(event) => { if (event.currentTarget === event.target) setDragOver(false); }}
            onDrop={(event) => {
              // Drag and drop straight into the chat (M37).
              const files = Array.from(event.dataTransfer.files ?? []);
              if (!files.length) return;
              event.preventDefault();
              setDragOver(false);
              handleFiles(files);
            }}
          >
            {dragOver && <div className="drop-hint"><Paperclip size={22}/><span>Fayllarni qo‘yib yuboring</span></div>}
            {nextCursor && <button className="older-button" disabled={loadingMessages} onClick={() => void loadOlder()}><ChevronDown size={15}/>{t.loadOlder}</button>}
            {loadingMessages && messages.length === 0 && <div className="message-loading"><span/><span/><span/></div>}
            {messageSearch && visibleMessages.length === 0 && <div className="search-no-results"><Search size={28}/><span>{t.noResults}</span></div>}
            {visibleMessages.map((message, index) => {
              const mine = message.senderId === user!.id;
              // Telegram'dagidek: avatar va muallif nomi faqat ko'p ishtirokchili chatlarda
              const multiAuthor = activeChat.type === 'GROUP' || activeChat.type === 'CHANNEL';
              const day = messageDay(message.createdAt);
              const previousDay = index ? messageDay(visibleMessages[index - 1]!.createdAt) : '';
              return <div key={message.id}>
                {day !== previousDay && <div className="date-divider"><span>{day}</span></div>}
                <div className={`message-row ${mine ? 'mine' : ''}`} data-message-id={message.id}>
                  {!mine && multiAuthor && <Avatar name={message.sender.displayName} src={message.sender.avatarUrl} size="sm" />}
                  <div className="message-shell">
                    <div id={`message-${message.id}`} className={`message-bubble ${message.failed ? 'failed' : ''} ${message.deletedAt ? 'deleted' : ''}`}>
                      {!mine && multiAuthor && <strong className="message-author">{message.sender.displayName}</strong>}
                      {message.forwardedFrom && !message.deletedAt && <span className="forwarded-label"><Forward size={13}/>Yo‘naltirilgan: {message.forwardedFrom}</span>}
                      {message.replyTo && <button className="reply-preview" onClick={() => document.getElementById(`message-${message.replyTo!.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}><strong>{message.replyTo.sender.displayName}</strong><span>{message.replyTo.content}</span></button>}
                      {/* `captionAbove` puts the caption over the media, like
                          Telegram's own caption placement switch. */}
                      {message.captionAbove && message.content && <p className="message-text caption-above"><RichText text={message.content}/></p>}
                      {message.attachments.length > 0 && <div className="message-attachments">
                        {message.attachments.map((a) => <AttachmentView
                          key={a.id}
                          attachment={a}
                          mine={mine}
                          onOpenImage={setLightbox}
                          onError={setError}
                        />)}
                      </div>}
                      {(!message.captionAbove || !message.attachments.length) && message.content && <p className="message-text"><RichText text={message.content}/></p>}
                      <span className="message-meta">{message.editedAt && !message.deletedAt && <em>{t.edited}</em>}<time>{timeFormatter.format(new Date(message.createdAt))}</time>{mine && (message.pending ? <Check size={14}/> : <CheckCheck size={14}/>)}</span>
                      {message.reactions.length > 0 && <div className="message-reactions">{message.reactions.map((reaction) => <button key={reaction.emoji} className={reaction.userIds.includes(user!.id) ? 'active' : ''} onClick={() => void toggleReaction(message, reaction.emoji)}><span>{reaction.emoji}</span><b>{reaction.count}</b></button>)}</div>}
                    </div>
                    {!message.pending && !message.deletedAt && <button className="message-action-button" aria-label={t.messageActions} aria-expanded={actionMessageId === message.id} onClick={() => setActionMessageId((current) => current === message.id ? null : message.id)}><MoreVertical size={17}/></button>}
                    {actionMessageId === message.id && <div className="message-action-menu" role="menu">
                      <div className="quick-reactions">{['👍','❤️','😂','🔥','👏'].map((emoji) => <button key={emoji} onClick={() => void toggleReaction(message, emoji)} aria-label={`${t.react}: ${emoji}`}>{emoji}</button>)}</div>
                      <button role="menuitem" onClick={() => startReply(message)}><Reply size={16}/>{t.reply}</button>
                      <button role="menuitem" onClick={() => { setForwardMsg(message); setActionMessageId(null); }}><Forward size={16}/>Yo‘naltirish</button>
                      <button role="menuitem" onClick={() => void saveMessage(message)}><Bookmark size={16}/>Saqlash</button>
                      <button role="menuitem" onClick={() => void togglePin(message)}>{pinnedMessages.some((p) => p.messageId === message.id) ? <><PinOff size={16}/>Yechish</> : <><Pin size={16}/>Qadab qo‘yish</>}</button>
                      {mine && <button role="menuitem" onClick={() => startEdit(message)}><Pencil size={16}/>{t.edit}</button>}
                      {mine && <button role="menuitem" className="danger" onClick={() => void deleteMessage(message)}><Trash2 size={16}/>{t.delete}</button>}
                    </div>}
                  </div>
                </div>
              </div>;
            })}
            {typing && <div className="typing-bubble"><span/><span/><span/></div>}
            <div ref={bottomRef}/>
            {newMessageCount > 0 && <button className="new-messages-button" onClick={() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' }); setNewMessageCount(0); nearBottomRef.current = true; }}>{newMessageCount} ta yangi xabar ↓</button>}
          </div>
          {activeChat.type === 'CHANNEL' && !activeChat.canPost
            ? <div className="channel-readonly"><Megaphone size={18}/><span>Siz kanal obunachisisiz — bu yerda faqat adminlar post joylaydi.</span><button type="button" onClick={() => void unsubscribeChannel()}>Obunani bekor qilish</button></div>
            : <form className="composer" onSubmit={(event) => void sendMessage(event)}>
            <div className="composer-column">
              {(replyingTo || editingId) && <div className="composer-context"><span>{editingId ? <Pencil size={17}/> : <Reply size={17}/>}</span><div><strong>{editingId ? t.editing : `${t.replyTo} ${replyingTo!.sender.displayName}`}</strong><small>{editingId ? composer : replyingTo!.content}</small></div><button type="button" onClick={cancelComposerAction} aria-label={t.cancel}><X size={18}/></button></div>}
              {(pendingAttachments.length > 0 || uploading) && <div className="composer-attachments">
                {pendingAttachments.map((a) => <div key={a.id} className="pending-attachment">
                  {a.kind === 'IMAGE' && a.mediaRole !== 'ANIMATION'
                    ? <img src={a.url} alt={a.fileName} className={a.spoiler ? 'blurred' : ''} />
                    : <span className="pending-file">{a.mediaRole === 'VOICE' ? <Mic size={18}/> : a.mediaRole === 'VIDEO_NOTE' ? <Video size={18}/> : a.kind === 'VIDEO' ? <Video size={18}/> : <FileText size={18}/>}</span>}
                  <span className="pending-name">
                    {a.mediaRole === 'VOICE' ? 'Ovozli xabar' : a.mediaRole === 'VIDEO_NOTE' ? 'Doira video' : a.mediaRole === 'ANIMATION' ? 'GIF' : a.fileName}
                    <small>
                      {a.spoiler ? 'spoiler · ' : ''}
                      {a.viewOnce ? 'bir marta' : a.ttlSeconds ? `${a.ttlSeconds}s` : ''}
                      {a.mutedAudio ? ' · ovozsiz' : ''}
                      {a.trimStartMs !== null ? ' · qirqilgan' : ''}
                    </small>
                  </span>
                  <button type="button" className="pending-options" aria-label="Media sozlamalari" onClick={() => setAttachmentMenuId((current) => current === a.id ? null : a.id)}><Timer size={14}/></button>
                  <button type="button" aria-label={t.cancel} onClick={() => setPendingAttachments((current) => current.filter((item) => item.id !== a.id))}><X size={14}/></button>
                  {attachmentMenuId === a.id && <div className="pending-menu" role="menu">
                    <button type="button" onClick={() => void patchPending(a.id, { spoiler: !a.spoiler })}>
                      <EyeOff size={15}/>{a.spoiler ? 'Spoilerni olib tashlash' : 'Spoiler ostiga yashirish'}
                    </button>
                    <span className="pending-menu-label">O‘z-o‘zini o‘chirish</span>
                    <button type="button" className={!a.viewOnce && !a.ttlSeconds ? 'active' : ''} onClick={() => void patchPending(a.id, { ttlSeconds: 0, viewOnce: false })}>Yo‘q</button>
                    {MEDIA_TTL_OPTIONS.map((seconds) => <button
                      key={seconds}
                      type="button"
                      className={!a.viewOnce && a.ttlSeconds === seconds ? 'active' : ''}
                      onClick={() => void patchPending(a.id, { ttlSeconds: seconds, viewOnce: false })}
                    >{seconds} soniya</button>)}
                    <button type="button" className={a.viewOnce ? 'active' : ''} onClick={() => void patchPending(a.id, { viewOnce: true, ttlSeconds: 0 })}>
                      <Flame size={15}/>Bir marta ko‘rish
                    </button>
                  </div>}
                </div>)}
                {uploading && <div className="pending-attachment uploading"><span>{uploadProgress}%</span></div>}
              </div>}
              {pendingAttachments.length > 0 && composer.trim().length > 0 && <label className="caption-above-toggle">
                <input type="checkbox" checked={captionAbove} onChange={(event) => setCaptionAbove(event.target.checked)}/>
                Izohni media ustida ko‘rsatish
              </label>}
              <div className="composer-box">
              <button type="button" className="composer-icon" onClick={() => setEmojiOpen((value) => !value)} aria-label={t.emoji}><Smile size={22}/></button>
              <input ref={fileInputRef} type="file" hidden multiple onChange={(e) => handleFiles(Array.from(e.target.files ?? []))} accept="image/*,application/pdf,text/plain,audio/*,video/mp4,video/webm,.doc,.docx,.xls,.xlsx,.zip" />
              <button type="button" className="composer-icon" onClick={() => fileInputRef.current?.click()} disabled={uploading} aria-label="Fayl biriktirish"><Paperclip size={22}/></button>
              <button type="button" className="composer-icon" onClick={() => setFormatOpen((v) => !v)} aria-label="Matn formati"><Type size={22}/></button>
              {formatOpen && <div className="format-bar" role="toolbar" aria-label="Matn formati">
                <button type="button" onClick={() => { wrapSelection('**'); setFormatOpen(false); }} aria-label="Qalin"><Bold size={18}/></button>
                <button type="button" onClick={() => { wrapSelection('__'); setFormatOpen(false); }} aria-label="Kursiv"><Italic size={18}/></button>
                <button type="button" onClick={() => { wrapSelection('~~'); setFormatOpen(false); }} aria-label="Chizilgan"><Strikethrough size={18}/></button>
                <button type="button" onClick={() => { wrapSelection('`'); setFormatOpen(false); }} aria-label="Kod"><Code size={18}/></button>
                <button type="button" onClick={() => { wrapSelection('||'); setFormatOpen(false); }} aria-label="Spoiler"><EyeOff size={18}/></button>
              </div>}
              {emojiOpen && <div className="emoji-picker" role="dialog" aria-label={t.emoji}>{['😀','😂','😍','👍','❤️','🔥','👏','🎉','🤝','😎','🙏','✨'].map((emoji) => <button type="button" key={emoji} onClick={() => { updateComposer(`${composer}${emoji}`); setEmojiOpen(false); }}>{emoji}</button>)}</div>}
              {recordingVoice
                ? <VoiceRecorder onDone={(result) => void onVoiceRecorded(result)} onCancel={() => setRecordingVoice(false)}/>
                : <textarea
                    ref={composerRef} rows={1} value={composer}
                    onChange={(e) => updateComposer(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}
                    onPaste={(e) => {
                      // Pasting a screenshot attaches it, like dropping a file.
                      const files = Array.from(e.clipboardData?.files ?? []);
                      if (files.length) { e.preventDefault(); handleFiles(files); }
                    }}
                    placeholder={editingId ? t.editing : t.writeMessage} aria-label={t.writeMessage}
                  />}
              </div>
            </div>
            {!recordingVoice && !editingId && <button type="button" className="composer-icon" onClick={() => setRoundOpen(true)} aria-label="Doira video xabar"><Video size={22}/></button>}
            {composer.trim() || pendingAttachments.length > 0 || editingId || recordingVoice
              ? <button className="send-button" type="submit" disabled={(!composer.trim() && pendingAttachments.length === 0) || !connected || savingEdit || uploading} aria-label={t.send}><Send size={20}/></button>
              : <button type="button" className="send-button mic" onClick={() => setRecordingVoice(true)} aria-label="Ovozli xabar yozish"><Mic size={20}/></button>}
          </form>}
          {lightbox && <div className="lightbox" role="dialog" aria-label={lightbox.fileName} onClick={() => setLightbox(null)}>
            <button className="lightbox-close" aria-label={t.close} onClick={() => setLightbox(null)}><X size={24}/></button>
            <img src={lightbox.url} alt={lightbox.fileName} onClick={(e) => e.stopPropagation()} />
            <a className="lightbox-download" href={lightbox.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}><Download size={18}/>{lightbox.fileName}</a>
          </div>}
        </>}
      </section>

      {activeChat && <aside className="info-pane" aria-label={t.info}>
        <header><strong>{t.info}</strong><button className="header-icon" onClick={() => setInfoOpen(false)} aria-label={t.close}><X size={21}/></button></header>
        <div className="info-profile"><Avatar name={activeChat.title} src={activeChat.avatarUrl} size="lg"/><h2>{activeChat.title}</h2>
          {activeChat.type === 'GROUP'
            ? <span><Users size={13}/> {activeChat.memberCount} a’zo</span>
            : <><span>@{activeChat.peer?.username}</span><p>{activeChat.peer?.bio || t.noBio}</p></>}
        </div>
        <div className="info-actions">
          <button onClick={() => setMuted((value) => !value)}>{muted ? <BellOff size={21}/> : <Bell size={21}/>}<span>{muted ? t.muted : t.notifications}</span></button>
          <button onClick={() => { setChatSearchOpen(true); setInfoOpen(false); }}><Search size={21}/><span>{t.search}</span></button>
        </div>
        {activeChat.type === 'GROUP' && <section className="info-section">
          <div className="info-section-head"><strong>A’zolar</strong>{canManage && <button className="link-button" onClick={() => setAddMembersOpen(true)}><UserPlus size={15}/>A’zo qo‘shish</button>}</div>
          <div className="member-list">
            {groupMembers.map((m) => <div key={m.userId} className="member-row">
              <Avatar name={m.user.displayName} src={m.user.avatarUrl} size="sm"/>
              <span className="member-meta"><strong>{m.user.displayName}</strong><small>@{m.user.username}</small></span>
              {m.role === 'OWNER' && <span className="role-badge owner"><Crown size={12}/>Ega</span>}
              {m.role === 'ADMIN' && <span className="role-badge"><Shield size={12}/>Admin</span>}
              {canManage && m.userId !== user!.id && m.role !== 'OWNER' && <button className="member-remove" aria-label="Chiqarish" onClick={() => void removeGroupMember(m.userId)}><UserMinus size={16}/></button>}
            </div>)}
          </div>
          <button className="leave-group" onClick={() => void removeGroupMember(user!.id)}><LogOut size={16}/>Guruhdan chiqish</button>
        </section>}
        <section className="info-section"><strong>{t.sharedMedia}</strong><div className="media-empty">{t.noMedia}</div></section>
      </aside>}

      {newChatOpen && <NewChatDialog onClose={() => setNewChatOpen(false)} onStart={startChat}/>}
      {newGroupOpen && <GroupDialog mode="create" onClose={() => setNewGroupOpen(false)} onSubmit={createGroup}/>}
      {addMembersOpen && <GroupDialog mode="add" onClose={() => setAddMembersOpen(false)} onSubmit={(_title, ids) => addGroupMembers(ids)}/>}
      {forwardMsg && <ForwardDialog chats={chats} onClose={() => setForwardMsg(null)} onPick={doForward}/>}
      {newChannelOpen && <ChannelDialog onClose={() => setNewChannelOpen(false)} onSubmit={createChannel}/>}
      {discoverOpen && <DiscoverDialog onClose={() => setDiscoverOpen(false)} onSubscribe={subscribeChannel}/>}
      {addAccountOpen && <AddAccountDialog onClose={() => setAddAccountOpen(false)}/>} 
      {settingsOpen && <SettingsDialog onClose={() => setSettingsOpen(false)} onLogout={logout} onEnableNotifications={enableNotifications}/>}
      {/* M37 editors run one file at a time, in the order they were picked. */}
      {editQueue[0] && editQueue[0].type.startsWith('image/') && <PhotoEditor
        key={`photo-${editQueue.length}-${editQueue[0].name}`}
        file={editQueue[0]}
        onDone={({ file }) => void onPhotoEdited(file)}
        onSkipEdits={() => {
          const original = editQueue[0]!;
          shiftEditQueue();
          // Measure the file that is actually uploaded: compression may scale
          // it down, so the original's dimensions would be wrong metadata.
          void (async () => {
            const file = await compressImage(original, 'compressed');
            await attachNow(file, await imageSize(file));
          })();
        }}
        onCancel={shiftEditQueue}
      />}
      {editQueue[0] && editQueue[0].type.startsWith('video/') && <VideoEditor
        key={`video-${editQueue.length}-${editQueue[0].name}`}
        file={editQueue[0]}
        onDone={(result) => void onVideoEdited(editQueue[0]!, result)}
        onSkipEdits={() => { const original = editQueue[0]!; shiftEditQueue(); void attachNow(original); }}
        onCancel={shiftEditQueue}
      />}
      {roundOpen && <RoundVideoRecorder onDone={(result) => void onRoundRecorded(result)} onClose={() => setRoundOpen(false)}/>}
      {callState && <div className="call-overlay" role="dialog" aria-modal="true" aria-label="Qo‘ng‘iroq">
        <div className="call-card">
          <div className="call-videos"><video ref={remoteVideoRef} autoPlay playsInline/><video ref={localVideoRef} autoPlay muted playsInline/></div>
          <Avatar name={activeChat?.title ?? user!.displayName} src={activeChat?.avatarUrl ?? user!.avatarUrl} size="lg"/>
          <h2>{activeChat?.title ?? user!.displayName}</h2>
          <p>{callState.status === 'incoming' ? 'Kiruvchi qo‘ng‘iroq' : callState.status === 'calling' ? 'Chaqirilmoqda…' : callState.status === 'connecting' ? 'Ulanmoqda…' : 'Qo‘ng‘iroq faol'}</p>
          <div className="call-controls">
            {callState.status === 'incoming' && <button className="accept-call" onClick={() => void acceptCall()} aria-label="Qabul qilish"><Phone size={21}/></button>}
            {callState.status !== 'incoming' && <button className={micMuted ? 'control-active' : ''} onClick={() => { const next = !micMuted; setMicMuted(next); localStreamRef.current?.getAudioTracks().forEach((track) => { track.enabled = !next; }); }} aria-label={micMuted ? 'Mikrofonni yoqish' : 'Mikrofonni o‘chirish'}>{micMuted ? <MicOff/> : <Mic/>}</button>}
            {callState.mode === 'video' && callState.status !== 'incoming' && <button className={cameraOff ? 'control-active' : ''} onClick={() => { const next = !cameraOff; setCameraOff(next); localStreamRef.current?.getVideoTracks().forEach((track) => { track.enabled = !next; }); }} aria-label={cameraOff ? 'Kamerani yoqish' : 'Kamerani o‘chirish'}><Video/></button>}
            <button className="end-call" onClick={endCall} aria-label={callState.status === 'incoming' ? 'Rad etish' : 'Qo‘ng‘iroqni tugatish'}><PhoneOff size={21}/></button>
          </div>
        </div>
      </div>}
    </main>
  );
}

function AddAccountDialog({ onClose }: { onClose: () => void }) {
  const t = useT();
  const setSession = useAppStore((state) => state.setSession);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await api<{ accessToken: string; user: PublicUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setSession(result.accessToken, result.user);
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t.accountLoginFailed);
    } finally {
      setBusy(false);
    }
  }

  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <form className="dialog account-dialog" role="dialog" aria-modal="true" aria-labelledby="add-account-title" onSubmit={submit}>
      <header><div><span className="section-kicker">JOVO</span><h2 id="add-account-title">{t.addAccount}</h2></div><button type="button" className="round-button" onClick={onClose} aria-label={t.close}><X size={20}/></button></header>
      <p className="dialog-copy">{t.addAccountHint}</p>
      <label className="field"><span>Email</span><div><Mail size={18}/><input required autoFocus type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="bobur@example.com" autoComplete="email"/></div></label>
      <label className="field"><span>{t.password}</span><div><LockKeyhole size={18}/><input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" autoComplete="current-password"/></div></label>
      {error && <div className="form-error" role="alert">{error}</div>}
      <button className="primary-button" disabled={busy} type="submit"><span>{busy ? t.waiting : t.addAccount}</span><UserPlus size={18}/></button>
    </form>
  </div>;
}

function NewChatDialog({ onClose, onStart }: { onClose: () => void; onStart: (user: PublicUser) => void }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PublicUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (query.trim().length < 2) return;
    const timer = setTimeout(async () => {
      setLoading(true); setError('');
      try { setResults(await api<PublicUser[]>(`/api/users?search=${encodeURIComponent(query)}`)); }
      catch (caught) { setError(caught instanceof Error ? caught.message : 'Qidiruv ishlamadi'); }
      finally { setLoading(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="new-chat-title">
      <header><div><span className="section-kicker">YANGI MULOQOT</span><h2 id="new-chat-title">Foydalanuvchini toping</h2></div><button className="round-button" onClick={onClose}><X size={20}/></button></header>
      <label className="search-box large"><Search size={18}/><input autoFocus value={query} onChange={(e) => { const value = e.target.value; setQuery(value); setError(''); if (value.trim().length < 2) setResults([]); }} placeholder="Ism yoki @username…" /></label>
      <div className="user-results">
        {query.length < 2 && <div className="search-empty"><Search size={28}/><p>Qidirish uchun kamida 2 ta belgi kiriting.</p></div>}
        {loading && <div className="search-empty"><div className="mini-loader"/><p>Qidirilmoqda…</p></div>}
        {error && <div className="form-error">{error}</div>}
        {!loading && query.length >= 2 && results.length === 0 && !error && <div className="search-empty"><p>Hech kim topilmadi.</p></div>}
        {results.map((person) => <button className="user-result" key={person.id} onClick={() => void onStart(person)}><Avatar name={person.displayName} src={person.avatarUrl}/><span><strong>{person.displayName}</strong><small>@{person.username}</small></span><ArrowLeft className="result-arrow" size={18}/></button>)}
      </div>
    </section>
  </div>;
}

function ChannelDialog({ onClose, onSubmit }: { onClose: () => void; onSubmit: (title: string, username: string) => Promise<void> }) {
  const [title, setTitle] = useState('');
  const [username, setUsername] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit() {
    if (title.trim().length < 2) { setError('Kanal nomini kiriting (kamida 2 belgi)'); return; }
    setBusy(true); setError('');
    try { await onSubmit(title.trim(), username.trim()); }
    catch (caught) { setError(caught instanceof Error ? caught.message : 'Kanal yaratilmadi'); setBusy(false); }
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="channel-title">
      <header><div><span className="section-kicker">YANGI KANAL</span><h2 id="channel-title">Kanal yarating</h2></div><button className="round-button" onClick={onClose}><X size={20}/></button></header>
      <label className="field"><span>Kanal nomi</span><div><Megaphone size={18}/><input autoFocus value={title} onChange={(e) => { setTitle(e.target.value); setError(''); }} placeholder="Masalan, JOVO yangiliklari"/></div></label>
      <label className="field"><span>Public manzil (ixtiyoriy)</span><div><AtSign size={18}/><input value={username} onChange={(e) => { setUsername(e.target.value); setError(''); }} placeholder="jovo_news"/></div></label>
      <p className="phone-icon-note">Manzil kiritilsa, kanal ochiq bo‘ladi va qidiruvda topiladi.</p>
      {error && <div className="form-error">{error}</div>}
      <button className="primary-button" disabled={busy} onClick={() => void submit()}><span>{busy ? 'Kutilmoqda…' : 'Kanal yaratish'}</span><Check size={18}/></button>
    </section>
  </div>;
}

function DiscoverDialog({ onClose, onSubscribe }: { onClose: () => void; onSubscribe: (chatId: string) => Promise<void> }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ChannelDiscoveryDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState('');
  useEffect(() => {
    if (query.trim().length < 2) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try { setResults(await api<ChannelDiscoveryDto[]>(`/api/chats/discover?search=${encodeURIComponent(query)}`)); }
      catch { setResults([]); }
      finally { setLoading(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);
  async function join(id: string) { setBusyId(id); try { await onSubscribe(id); } finally { setBusyId(''); } }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="discover-title">
      <header><div><span className="section-kicker">KANALLAR</span><h2 id="discover-title">Kanal toping</h2></div><button className="round-button" onClick={onClose}><X size={20}/></button></header>
      <label className="search-box large"><Search size={18}/><input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); if (e.target.value.trim().length < 2) setResults([]); }} placeholder="Kanal nomi yoki @manzil…"/></label>
      <div className="user-results">
        {query.length < 2 && <div className="search-empty"><Megaphone size={28}/><p>Ochiq kanalni nomi yoki @manzili bo‘yicha qidiring.</p></div>}
        {loading && <div className="search-empty"><div className="mini-loader"/><p>Qidirilmoqda…</p></div>}
        {!loading && query.length >= 2 && results.length === 0 && <div className="search-empty"><p>Kanal topilmadi.</p></div>}
        {results.map((c) => <div className="user-result channel-result" key={c.id}>
          <span className="group-avatar"><Megaphone size={18}/></span>
          <span><strong>{c.title}</strong><small>{c.username ? `@${c.username} · ` : ''}{c.memberCount} obunachi</small></span>
          {c.isSubscribed ? <span className="role-badge">Obuna</span> : <button className="link-button" disabled={busyId === c.id} onClick={() => void join(c.id)}>Obuna bo‘lish</button>}
        </div>)}
      </div>
    </section>
  </div>;
}

function ForwardDialog({ chats, onClose, onPick }: { chats: ChatSummary[]; onClose: () => void; onPick: (chatId: string) => Promise<void> }) {
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);
  const filtered = chats.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));
  async function pick(chatId: string) { setBusy(true); await onPick(chatId); setBusy(false); }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="forward-title">
      <header><div><span className="section-kicker">YO‘NALTIRISH</span><h2 id="forward-title">Qayerga yuborilsin?</h2></div><button className="round-button" onClick={onClose}><X size={20}/></button></header>
      <label className="search-box large"><Search size={18}/><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Suhbatni qidiring…"/></label>
      <div className="user-results">
        {filtered.length === 0 && <div className="search-empty"><p>Suhbat topilmadi.</p></div>}
        {filtered.map((chat) => <button className="user-result" key={chat.id} disabled={busy} onClick={() => void pick(chat.id)}>
          {chat.type === 'GROUP' ? <span className="group-avatar"><Users size={18}/></span> : <Avatar name={chat.title} src={chat.avatarUrl}/>}
          <span><strong>{chat.title}</strong><small>{chat.type === 'GROUP' ? `${chat.memberCount} a’zo` : `@${chat.peer?.username ?? ''}`}</small></span>
          <Forward className="result-arrow" size={18}/>
        </button>)}
      </div>
    </section>
  </div>;
}

function GroupDialog({ mode, onClose, onSubmit }: { mode: 'create' | 'add'; onClose: () => void; onSubmit: (title: string, memberIds: string[]) => Promise<void> }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<PublicUser[]>([]);
  const [selected, setSelected] = useState<PublicUser[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (query.trim().length < 2) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try { setResults(await api<PublicUser[]>(`/api/users?search=${encodeURIComponent(query)}`)); }
      catch { setResults([]); }
      finally { setLoading(false); }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);
  function toggle(person: PublicUser) {
    setSelected((cur) => cur.some((p) => p.id === person.id) ? cur.filter((p) => p.id !== person.id) : [...cur, person]);
  }
  async function submit() {
    if (mode === 'create' && title.trim().length < 2) { setError('Guruh nomini kiriting (kamida 2 belgi)'); return; }
    if (selected.length === 0) { setError("Kamida bitta a’zo tanlang"); return; }
    setBusy(true); setError('');
    try { await onSubmit(title.trim(), selected.map((p) => p.id)); }
    catch (caught) { setError(caught instanceof Error ? caught.message : 'Amal bajarilmadi'); setBusy(false); }
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="group-dialog-title">
      <header><div><span className="section-kicker">{mode === 'create' ? 'YANGI GURUH' : 'A’ZO QO‘SHISH'}</span><h2 id="group-dialog-title">{mode === 'create' ? 'Guruh yarating' : 'A’zolarni tanlang'}</h2></div><button className="round-button" onClick={onClose}><X size={20}/></button></header>
      {mode === 'create' && <label className="field"><span>Guruh nomi</span><div><Users size={18}/><input value={title} onChange={(e) => { setTitle(e.target.value); setError(''); }} placeholder="Masalan, Loyiha jamoasi" autoFocus/></div></label>}
      {selected.length > 0 && <div className="selected-chips">{selected.map((p) => <button key={p.id} type="button" className="chip" onClick={() => toggle(p)}>{p.displayName}<X size={13}/></button>)}</div>}
      <label className="search-box large"><Search size={18}/><input value={query} onChange={(e) => { setQuery(e.target.value); if (e.target.value.trim().length < 2) setResults([]); }} placeholder="Ism yoki @username…"/></label>
      <div className="user-results">
        {query.length < 2 && selected.length === 0 && <div className="search-empty"><Search size={28}/><p>Qidirish uchun kamida 2 ta belgi kiriting.</p></div>}
        {loading && <div className="search-empty"><div className="mini-loader"/><p>Qidirilmoqda…</p></div>}
        {results.map((person) => { const sel = selected.some((p) => p.id === person.id); return <button className={`user-result ${sel ? 'selected' : ''}`} key={person.id} onClick={() => toggle(person)}><Avatar name={person.displayName} src={person.avatarUrl}/><span><strong>{person.displayName}</strong><small>@{person.username}</small></span>{sel ? <CircleCheck className="result-arrow" size={19}/> : <span className="result-arrow dim"><UserPlus size={17}/></span>}</button>; })}
      </div>
      {error && <div className="form-error">{error}</div>}
      <button className="primary-button" disabled={busy} onClick={() => void submit()}><span>{busy ? 'Kutilmoqda…' : mode === 'create' ? 'Guruh yaratish' : 'Qo‘shish'}</span><Check size={18}/></button>
    </section>
  </div>;
}

function SettingsDialog({ onClose, onLogout, onEnableNotifications }: { onClose: () => void; onLogout: () => void; onEnableNotifications: () => Promise<boolean> }) {
  const t = useT();
  const { user, locale, theme, setLocale, setTheme, notificationsEnabled, setNotificationsEnabled } = useAppStore();
  async function toggleNotifications() {
    if (notificationsEnabled) { setNotificationsEnabled(false); return; }
    const ok = await onEnableNotifications();
    if (ok) setNotificationsEnabled(true);
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="dialog settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <header><div><span className="section-kicker">JOVO</span><h2 id="settings-title">{t.settings}</h2></div><button className="round-button" onClick={onClose}><X size={20}/></button></header>
      <div className="settings-profile"><Avatar name={user!.displayName} src={user!.avatarUrl} size="lg"/><div><strong>{user!.displayName}</strong><span>@{user!.username}</span></div></div>
      <div className="setting-group"><label>{t.language}</label><div className="segmented">{(['uz','ru','en'] as const).map((item) => <button key={item} className={locale === item ? 'active' : ''} onClick={() => setLocale(item)}>{item.toUpperCase()}</button>)}</div></div>
      <div className="setting-group"><label>{t.appearance}</label><div className="segmented"><button className={theme === 'light' ? 'active' : ''} onClick={() => setTheme('light')}><Sun size={16}/>{t.light}</button><button className={theme === 'dark' ? 'active' : ''} onClick={() => setTheme('dark')}><Moon size={16}/>{t.dark}</button></div></div>
      <div className="setting-group"><label>Bildirishnomalar</label><button type="button" className={`switch ${notificationsEnabled ? 'on' : ''}`} role="switch" aria-checked={notificationsEnabled} aria-label="Bildirishnomalar" onClick={() => void toggleNotifications()}><span className="switch-dot"/></button></div>
      <p className="setting-hint">Yoqilsa, ilova ochiq bo‘lganda (yoki boshqa oynadaligingizda) yangi xabarlar haqida brauzer bildirishnomasi ko‘rsatiladi. Brauzer ruxsati faqat shu yerda yoqqaningizda so‘raladi.</p>
      <button className="logout-button" onClick={() => void onLogout()}><LogOut size={18}/>{t.logout}</button>
    </section>
  </div>;
}
