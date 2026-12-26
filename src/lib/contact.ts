import { content } from '@/data/content';

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
  /** Honeypot field — must remain empty for legitimate users */
  company?: string;
}

export interface ContactResult {
  success: boolean;
  error?: string;
  timedOut?: boolean;
}

const REQUEST_TIMEOUT_MS = 10_000;

export function validateContact(input: ContactSubmission): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const email = input.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }
  return errors;
}

export async function submitContactForm(input: ContactSubmission): Promise<ContactResult> {
  if (input.company && input.company.trim().length > 0) {
    return { success: true };
  }

  const endpoint = content.formspreeEndpoint;
  if (!endpoint) {
    return { success: false, error: 'Contact form endpoint is not configured.' };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: input.name.trim(),
        email: input.email.trim(),
        message: input.message.trim(),
      }),
      signal: controller.signal,
    });

    if (response.ok) {
      return { success: true };
    }

    let serverMessage: string | undefined;
    try {
      const payload = (await response.json()) as { error?: string };
      serverMessage = payload?.error;
    } catch {
      // Ignore non-JSON error bodies
    }

    return {
      success: false,
      error: serverMessage ?? `The form service returned an unexpected error (HTTP ${response.status}).`,
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        success: false,
        timedOut: true,
        error: 'The request timed out after 10 seconds. Please retry or use direct email below.',
      };
    }
    return {
      success: false,
      error:
        err instanceof Error
          ? `Could not reach the form service (${err.message}). Please use direct email below.`
          : 'Network error while sending your message. Please use direct email below.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function buildMailtoHref(name: string, email: string, message: string): string {
  const subject = encodeURIComponent(
    name.trim() ? `Portfolio inquiry from ${name.trim()}` : 'Portfolio inquiry'
  );
  const body = encodeURIComponent(
    `From: ${name.trim() || 'Visitor'} (${email.trim() || 'no email provided'})\n\n${message.trim()}`
  );
  return `mailto:${content.profile.email}?subject=${subject}&body=${body}`;
}
