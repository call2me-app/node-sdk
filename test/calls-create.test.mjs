import assert from 'node:assert';
import { test } from 'node:test';

async function yakala(data) {
  const { Call2Me } = await import('../src/index.js');
  let seen;
  global.fetch = async (url, opts) => {
    seen = { url: url.toString(), method: opts.method, body: JSON.parse(opts.body) };
    return { ok: true, status: 200, json: async () => ({ call_id: 'call_1' }) };
  };
  const out = await new Call2Me('sk_test').calls.create(data);
  assert.equal(out.call_id, 'call_1');
  assert.equal(seen.method, 'POST');
  assert.ok(seen.url.endsWith('/v1/calls'));
  return seen.body;
}

test('calls.create sends dynamic_variables and begin_message when given', async () => {
  const body = await yakala({
    agent_id: 'agent_1',
    to_number: '+15550001111',
    dynamic_variables: { name: 'Ada', order_id: 'A-42' },
    begin_message: 'Hi {{name}}, calling about order {{order_id}}.',
  });
  assert.deepEqual(body.dynamic_variables, { name: 'Ada', order_id: 'A-42' });
  assert.equal(body.begin_message, 'Hi {{name}}, calling about order {{order_id}}.');
});

test('calls.create omits them when not given (undefined/null not sent)', async () => {
  const body = await yakala({
    agent_id: 'agent_1',
    to_number: '+15550001111',
    dynamic_variables: undefined,
    begin_message: null,
  });
  assert.deepEqual(body, { agent_id: 'agent_1', to_number: '+15550001111' });
});
