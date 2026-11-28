// @vitest-environment jsdom
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RichText } from './richtext';

describe('RichText', () => {
  it('renders bold, italic, strike and inline code', () => {
    const { container } = render(<RichText text="a **bold** b __it__ c ~~s~~ d `code`" />);
    expect(container.querySelector('strong')?.textContent).toBe('bold');
    expect(container.querySelector('em')?.textContent).toBe('it');
    expect(container.querySelector('s')?.textContent).toBe('s');
    expect(container.querySelector('code')?.textContent).toBe('code');
  });

  it('auto-links URLs with safe rel/target', () => {
    const { container } = render(<RichText text="visit https://jovo.uz now" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://jovo.uz');
    expect(link?.getAttribute('target')).toBe('_blank');
    expect(link?.getAttribute('rel')).toContain('noopener');
  });

  it('renders a spoiler that starts concealed', () => {
    const { container } = render(<RichText text="||secret||" />);
    const spoiler = container.querySelector('.md-spoiler');
    expect(spoiler?.textContent).toBe('secret');
    expect(spoiler?.className).not.toContain('revealed');
  });

  it('leaves plain text unchanged and ignores single underscores', () => {
    const { container } = render(<RichText text="hello user_name" />);
    expect(container.textContent).toBe('hello user_name');
    expect(container.querySelector('em')).toBeNull();
  });
});
