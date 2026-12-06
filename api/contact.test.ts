import test from 'node:test';
import assert from 'node:assert/strict';
import {
  processContactSubmission,
  stripHeaderControls,
  escapeHtml,
} from './contact';

test('stripHeaderControls removes CR, LF, and tabs to prevent header injection', () => {
  assert.equal(stripHeaderControls('Alice\r\nBcc: evil@example.com'), 'Alice Bcc: evil@example.com');
  assert.equal(stripHeaderControls('Topic\twith\ntabs'), 'Topic with tabs');
  assert.equal(stripHeaderControls('  Clean Name  '), 'Clean Name');
});

test('escapeHtml neutralizes HTML and script metacharacters', () => {
  const raw = `<script>alert("x" & 'y')</script>`;
  assert.equal(
    escapeHtml(raw),
    '&lt;script&gt;alert(&quot;x&quot; &amp; &#39;y&#39;)&lt;/script&gt;'
  );
});

test('processContactSubmission silently accepts filled honeypot without sending mail', async () => {
  const res = await processContactSubmission(
    {
      name: 'Bot',
      email: 'bot@example.com',
      topic: 'Spam',
      message: 'This is a bot message with enough characters.',
      website: 'https://spam.example',
    },
    '198.51.100.1'
  );
  assert.equal(res.status, 200);
  assert.equal(res.body.ok, true);
});

test('processContactSubmission rejects invalid body and out-of-bounds fields', async () => {
  const badBody = await processContactSubmission(null, '198.51.100.2');
  assert.equal(badBody.status, 400);
  assert.equal(badBody.body.code, 'INVALID_BODY');

  const shortName = await processContactSubmission(
    { name: 'A', email: 'a@example.com', topic: 'Help', message: 'Valid message body text.' },
    '198.51.100.3'
  );
  assert.equal(shortName.status, 400);
  assert.equal(shortName.body.code, 'INVALID_NAME');

  const badEmail = await processContactSubmission(
    { name: 'Amina', email: 'not-an-email', topic: 'Help', message: 'Valid message body text.' },
    '198.51.100.4'
  );
  assert.equal(badEmail.status, 400);
  assert.equal(badEmail.body.code, 'INVALID_EMAIL');

  const shortTopic = await processContactSubmission(
    { name: 'Amina', email: 'amina@example.com', topic: '!', message: 'Valid message body text.' },
    '198.51.100.5'
  );
  assert.equal(shortTopic.status, 400);
  assert.equal(shortTopic.body.code, 'INVALID_TOPIC');

  const shortMessage = await processContactSubmission(
    { name: 'Amina', email: 'amina@example.com', topic: 'Trip question', message: 'Hi' },
    '198.51.100.6'
  );
  assert.equal(shortMessage.status, 400);
  assert.equal(shortMessage.body.code, 'INVALID_MESSAGE');
});

test('processContactSubmission returns 503 cleanly when server mail env vars are absent', async () => {
  const prevTo = process.env.CONTACT_TO_EMAIL;
  const prevResend = process.env.RESEND_API_KEY;
  const prevSmtp = process.env.SMTP_HOST;
  delete process.env.CONTACT_TO_EMAIL;
  delete process.env.RESEND_API_KEY;
  delete process.env.SMTP_HOST;

  try {
    const res = await processContactSubmission(
      {
        name: 'Youssef',
        email: 'youssef@example.com',
        topic: 'Marrakech guide',
        message: 'Thanks for putting together such a helpful guide!',
        lang: 'fr',
      },
      '198.51.100.7'
    );
    assert.equal(res.status, 503);
    assert.equal(res.body.code, 'MAIL_NOT_CONFIGURED');
  } finally {
    if (prevTo !== undefined) process.env.CONTACT_TO_EMAIL = prevTo;
    if (prevResend !== undefined) process.env.RESEND_API_KEY = prevResend;
    if (prevSmtp !== undefined) process.env.SMTP_HOST = prevSmtp;
  }
});

test('processContactSubmission enforces per-IP rate limit (429 on 6th request)', async () => {
  const ip = '198.51.100.99';
  for (let i = 0; i < 5; i++) {
    const res = await processContactSubmission(
      { name: 'X', email: 'x', topic: 'x', message: 'x' },
      ip
    );
    assert.notEqual(res.status, 429);
  }
  const blocked = await processContactSubmission(
    {
      name: 'Youssef',
      email: 'youssef@example.com',
      topic: 'Question',
      message: 'This request should be rate limited.',
    },
    ip
  );
  assert.equal(blocked.status, 429);
  assert.equal(blocked.body.code, 'RATE_LIMITED');
});
