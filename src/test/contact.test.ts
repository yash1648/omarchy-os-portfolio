import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildMailtoHref, submitContactForm, validateContact } from '@/lib/contact';

describe('contact form helpers', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('validates name, email and message length', () => {
    expect(validateContact({ name: 'A', email: 'bad', message: 'short' })).toEqual({
      name: expect.any(String),
      email: expect.any(String),
      message: expect.any(String),
    });

    expect(
      validateContact({ name: 'Alex', email: 'alex@example.com', message: 'Hello there, reaching out!' })
    ).toEqual({});
  });

  it('submits valid payload and handles server failure gracefully', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce({ ok: true, status: 200 }));
    const ok = await submitContactForm({
      name: 'Alex',
      email: 'alex@example.com',
      message: 'Hello there, reaching out about a role.',
    });
    expect(ok.success).toBe(true);

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Upstream unavailable' }),
      })
    );
    const fail = await submitContactForm({
      name: 'Alex',
      email: 'alex@example.com',
      message: 'Hello there, reaching out about a role.',
    });
    expect(fail.success).toBe(false);
    expect(fail.error).toContain('Upstream unavailable');
  });

  it('builds a properly encoded mailto fallback href', () => {
    const href = buildMailtoHref('Jane Doe', 'jane@example.com', 'Hi Yash & team');
    expect(href).toContain('mailto:yashbagal623@gmail.com');
    expect(href).toContain(encodeURIComponent('Jane Doe'));
    expect(href).toContain(encodeURIComponent('Hi Yash & team'));
  });
});
