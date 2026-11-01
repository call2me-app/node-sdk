# Call2Me Node.js SDK

The official Node.js SDK for [Call2Me](https://call2me.app) — the AI voice agent platform.

Build, deploy, and manage AI voice agents that handle real phone calls, extract data, and take automated actions.

[![npm](https://img.shields.io/npm/v/call2me-sdk)](https://www.npmjs.com/package/call2me-sdk)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## Features

- **22 API Resources** — Full coverage of the Call2Me REST API
- **Voice Agents** — Create agents with 30+ AI models and custom voices
- **Phone & Web Calls** — Inbound/outbound via SIP, browser, or chat widget
- **Campaigns** — Bulk outbound calling with CSV upload
- **Scheduled Calls** — Book follow-ups at specific dates
- **Post-Call Intelligence** — Auto-extract data and trigger actions
- **Knowledge Base** — RAG-powered answers from your documents
- **White-Label** — Custom branding, domain, and tenant management
- **Payments** — Checkout, saved cards, auto-charge
- **Zero Dependencies** — Uses native `fetch`

## Installation

```bash
npm install call2me-sdk
```

Requires Node.js 18+

## Getting Your API Key

1. Sign up at [dash.call2me.app](https://dash.call2me.app/signup) — you get **$5 free credit**
2. Go to **API Keys** in the dashboard
3. Click **Create API Key** and copy your `sk_call2me_...` key

## Quick Start

```javascript
import { Call2Me } from 'call2me-sdk';          // or: const { Call2Me } = require('call2me-sdk');
const client = new Call2Me('sk_call2me_...');

// Create an agent (top-level await: use an .mjs file, or wrap in an async function)
const agent = await client.agents.create({
  agent_name: 'Sales Agent',
  voice_id: 'elevenlabs-CFzl8WvPQ92EKMBs2hpS',
  language: 'tr-TR',
  response_engine: {
    type: 'call2me-llm',
    system_prompt: 'You are a friendly sales agent.'
  }
});

// List calls
const { calls } = await client.calls.list();

// Check balance
const balance = await client.wallet.balance();
console.log(`Balance: $${balance.balance_usd}`);
```

## Full API Reference

### Agents
```javascript
await client.agents.list(limit, offset)
await client.agents.get('agent_id')
await client.agents.create({ agent_name, voice_id, ... })
await client.agents.update('agent_id', { agent_name: 'New Name' })
await client.agents.delete('agent_id')
await client.agents.duplicate('agent_id')
await client.agents.stats('agent_id', days)
await client.agents.globalStats()
```

### Calls
```javascript
// Outbound call (REAL — dialled and charged). dynamic_variables fill {{key}}
// placeholders in the agent's prompt/opening/closing for this call only;
// begin_message is this call's opening line (outbound ignores the static one).
await client.calls.create({
  agent_id: 'agent_id',
  to_number: '+15551234567',
  dynamic_variables: { name: 'Ada', order_id: 'A-42' },
  begin_message: 'Hi {{name}}, calling about your order {{order_id}}.',
})
await client.calls.list(limit, offset, agentId)
await client.calls.get('call_id')
await client.calls.end('call_id')
await client.calls.recording('call_id')
```

### Knowledge Base
```javascript
await client.knowledgeBases.list()
await client.knowledgeBases.get('kb_id')
await client.knowledgeBases.create({ name: 'FAQ', texts: [{ title: 'Returns', text: '...' }] })
await client.knowledgeBases.delete('kb_id')
await client.knowledgeBases.addSource('kb_id', { type: 'text', name: 'Intro', content: '...' })
await client.knowledgeBases.addSource('kb_id', { type: 'url', content: 'https://example.com/faq' })
await client.knowledgeBases.query('kb_id', 'question', topK)
```

### Campaigns
```javascript
await client.campaigns.list()
await client.campaigns.get('campaign_id')
await client.campaigns.create({ name, agent_id, from_number })
await client.campaigns.update('campaign_id', { name: 'Updated' })
await client.campaigns.delete('campaign_id')
await client.campaigns.start('campaign_id')
await client.campaigns.pause('campaign_id')
await client.campaigns.resume('campaign_id')
await client.campaigns.cancel('campaign_id')
await client.campaigns.contacts('campaign_id')
```

### Scheduled Calls
```javascript
await client.schedules.list()
await client.schedules.get('schedule_id')
await client.schedules.create({ agent_id, phone_number, scheduled_at, timezone })
await client.schedules.update('schedule_id', { scheduled_at: '...' })
await client.schedules.delete('schedule_id')
await client.schedules.cancel('schedule_id')
```

### Phone Numbers
```javascript
await client.phoneNumbers.list()
await client.phoneNumbers.get('+908501234567')
await client.phoneNumbers.create({ phone_number, trunk_id })
await client.phoneNumbers.update('+908501234567', { display_name: 'Main' })
await client.phoneNumbers.delete('+908501234567')
await client.phoneNumbers.bindAgent('+908501234567', 'agent_id')
await client.phoneNumbers.unbindAgent('+908501234567')
```

### SIP Trunks
```javascript
await client.sipTrunks.list()
await client.sipTrunks.get('trunk_id')
await client.sipTrunks.create({ name, sip_server, sip_username, sip_password })
await client.sipTrunks.update('trunk_id', { name: 'Updated' })
await client.sipTrunks.delete('trunk_id')
await client.sipTrunks.test('trunk_id')
```

### Wallet & Billing
```javascript
await client.wallet.balance()
await client.wallet.transactions(limit, offset)
await client.wallet.analytics(days)
await client.wallet.pricing()
```

### Payments
```javascript
await client.payments.checkout(50.0, 'USD')
await client.payments.history(limit)
await client.payments.savedCards()
await client.payments.autoCharge()
await client.payments.updateAutoCharge({ enabled: true, threshold_usd: 5, charge_amount_usd: 50 })
```

### API Keys
```javascript
await client.apiKeys.list()
await client.apiKeys.create({ name: 'Production Key' })
await client.apiKeys.revoke('key_id')
await client.apiKeys.delete('key_id')
await client.apiKeys.usage('key_id')
```

### Users & Branding
```javascript
await client.users.me()
await client.users.update({ full_name: 'John Doe' })
await client.users.stats()
await client.users.usage(days)
await client.users.dailyUsage(days)
await client.users.branding()
await client.users.updateBranding({ app_name: 'My Platform', primary_color: '#6366f1' })
await client.users.tenantMembers(page, perPage)
```

### Widgets
```javascript
await client.widgets.list()
await client.widgets.get('widget_id')
await client.widgets.create({ agent_id, name: 'Support' })
await client.widgets.update('widget_id', { greeting_message: 'Hi!' })
await client.widgets.delete('widget_id')
await client.widgets.chat('widget_id', 'Hello, I need help')
```

### Voices
```javascript
await client.voices.list()
await client.voices.providers()
```

### Headless voice sessions
```javascript
// Server-side: get a token
const s = await client.voiceSessions.create('agent_abc123')

// Browser: connect with the helper (livekit-client is a peer dependency)
import { startVoiceSession } from 'call2me-sdk/voice'
import { Room } from 'livekit-client'
const session = await startVoiceSession({ url: s.url, token: s.token, Room })
// mic is on, the agent is talking. session.stop() to end.
```

### Interpreters
```javascript
const it = await client.interpreters.create({ name: 'Supplier calls', source_language: 'en', target_language: 'zh' })
await client.interpreters.enableWeb(it.interpreter_id)      // browser link, no app needed
await client.interpreters.webStatus(it.interpreter_id)
await client.interpreters.list() / get(id) / update(id, data) / delete(id) / calls()
```

### Numbers & SMS
```javascript
await client.numbers.allowedCountries()
await client.numbers.search({ country: 'US', area_code: '415' })
await client.numbers.checkout({ phone_number: '+1415...', agent_id })   // paid
await client.sms.send('+1415...', 'Hello', '+1650...')
await client.sms.list({ direction: 'inbound' })
```

### Chats
```javascript
await client.chats.list(limit)
await client.chats.get('session_id')
await client.chats.sendMessage('session_id', 'Hello!', model)
```

### Events

Forward application errors and business events to the Call2Me
observability pipeline. The POST endpoint is public; sending the API
key lifts your per-minute ceiling from 10 (anon) to 100.

```javascript
await client.events.report('payment_failed', 'Paddle rejected the webhook', {
  source: 'api',
  severity: 'error',
  meta: { payment_id: 'pay_abc', provider: 'paddle' },
});

// Admin-only, requires a dashboard session token (JWT) — sk_ API keys get 401:
await client.events.query({ severity: 'error', hours: 24 });
```

Common `type` values: `js_error`, `unhandled_rejection`, `http_5xx`,
`auth_login`, `auth_signup`, `payment_success`, `payment_failed`,
`call_started`, `call_ended`, `call_failed`, `agent_crash`.

## Error Handling

```javascript
try {
  const agent = await client.agents.get('invalid_id');
} catch (err) {
  console.error(err.message); // "Call2Me API Error 404: Agent not found"
  console.error(err.status, err.detail); // 404 'Agent not found' (validation errors: array)
}
```

## Links

- **Website**: [call2me.app](https://call2me.app)
- **Dashboard**: [dash.call2me.app](https://dash.call2me.app)
- **API Docs**: [call2me.app/docs](https://call2me.app/docs)
- **Guides**: [call2me.app/guides](https://call2me.app/guides)
- **GitHub**: [github.com/call2me-app/node-sdk](https://github.com/call2me-app/node-sdk)
- **Support**: [support@call2me.app](mailto:support@call2me.app)

## Changelog

### 1.6.0 (2026-11-01)
- `calls.create` accepts `dynamic_variables` (`{key: string}`, fills `{{key}}` in prompt/opening/closing) and `begin_message` (opening line for that call). Typed as `CallCreateParams`.

### 1.5.2 (2026-10-14)
- ESM support: `import { Call2Me } from 'call2me-sdk'` now works (was `ERR_PACKAGE_PATH_NOT_EXPORTED`).
- Fixed `knowledgeBases.create` / `addSource` (sent field names the API rejected with 422).
- Fixed `payments.updateAutoCharge` (threshold and amount were silently ignored).
- Errors expose `err.status` and `err.detail`; validation errors are no longer `[object Object]`.
- TypeScript: added `interpreters`, `numbers`, `sms`, `calls.create`, `wallet.analytics/pricing`, `apiKeys.usage`; types for `call2me-sdk/voice`.

### 1.5.0 – 1.5.1 (2026-10-05)
- Added `interpreters`, `numbers`, `sms`, `extension` resources and `calls.create` (outbound calls).

### 1.4.0 (2026-07-02)
- Added `voiceSessions.create(agentId, context)` — open a headless AI voice session with an agent.
- Added `call2me-sdk/voice` browser helper `startVoiceSession({ url, token, Room })` (livekit-client is a peer dependency).

### 1.3.0 (2026-04-24)
- Add `events` resource — `client.events.report()` and `.query()` for
  forwarding errors and business events to the observability pipeline.
- First real `src/index.d.ts` for TypeScript autocomplete.
- Published with npm provenance via OIDC Trusted Publishing (no NPM_TOKEN).

### 1.2.0
- All 14 resources, campaigns, schedules, widgets.

## License

MIT
