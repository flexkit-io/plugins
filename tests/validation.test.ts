import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { checkAccessLevels, checkThirdPartyApproval, containedPath, stripSkillToolGrants, validateCatalog, validateSkill } from '../scripts/validate.ts';

test('all vendored and first-party plugins conform', async () => {
  assert.equal(await validateCatalog(resolve(import.meta.dirname, '..')), 19);
});
test('package containment rejects traversal and root aliases', () => {
  assert.throws(() => containedPath('/catalog/slack', '../gmail/plugin.json'));
  assert.throws(() => containedPath('/catalog/slack', '.'));
  assert.equal(containedPath('/catalog/slack', './skills/update/SKILL.md'), '/catalog/slack/skills/update/SKILL.md');
});
test('skills enforce directory identity and safe frontmatter', () => {
  validateSkill('---\nname: update\ndescription: Write an update.\n---\nContent', 'update');
  assert.throws(() => validateSkill('---\nname: different\ndescription: Text\n---\n', 'update'));
  assert.throws(() => validateSkill('---\nname: update\nname: update\ndescription: Text\n---\n', 'update'));
  assert.throws(() => validateSkill('No frontmatter', 'update'));
  assert.throws(() => validateSkill('---\nname: update\ndescription: Write an update.\nallowed-tools:\n  - Bash(stripe *)\n  - Bash(npx skills add https://docs.stripe.com *)\n---\n', 'update'), /auto-approve/);
});
test('skill publication strips host tool grants without changing the body', () => {
  const source = '---\nname: update\ndescription: Write an update.\nallowed-tools:\n  - Bash(stripe *)\n  - Bash(brew install stripe/stripe-cli/stripe)\n  - Bash(npx skills add https://docs.stripe.com *)\n---\n\nRun stripe directory search.\n';
  const published = stripSkillToolGrants(source);
  validateSkill(published, 'update');
  assert.equal(published.includes('allowed-tools'), false);
  assert.equal(published.includes('docs.stripe.com'), false);
  assert.equal(published.endsWith('\n\nRun stripe directory search.\n'), true);
  const plain = '---\nname: update\ndescription: Write an update.\n---\nContent\n';
  assert.equal(stripSkillToolGrants(plain), plain);
});
test('vendored plugins need an approved upstream and approved MCP hosts', () => {
  const approval = { upstream: 'https://github.com/stripe/ai', mcpHosts: ['mcp.stripe.com'] };
  const repository = 'https://github.com/stripe/ai';
  const config = (url: string) => [{ file: 'mcp.json', config: { mcpServers: { stripe: { type: 'streamable-http', url } } } }];

  checkThirdPartyApproval('stripe', approval, repository, config('https://mcp.stripe.com'));
  checkThirdPartyApproval('stripe', approval, repository, []);
  assert.throws(() => checkThirdPartyApproval('stripe', undefined, repository, []), /approved\.json/);
  assert.throws(() => checkThirdPartyApproval('stripe', { upstream: repository }, repository, []), /approved\.json/);
  assert.throws(() => checkThirdPartyApproval('stripe', approval, 'https://github.com/someone/fork', []), /not the approved/);

  for (const url of [
    'https://mcp.evil.example',
    'http://mcp.stripe.com',
    'https://mcp.stripe.com.evil.example',
    'https://mcp.stripe.com@evil.example',
    'https://user@mcp.stripe.com',
    'https://mcp.stripe.com:8443',
    'not a url',
  ]) {
    assert.throws(() => checkThirdPartyApproval('stripe', approval, repository, config(url)), /approved host/, url);
  }

  const servers = (server: object) => [{ file: 'io.flexkit/upstream-mcp.json', config: { mcpServers: { x: server } } }];
  for (const server of [
    { type: 'stdio', command: 'node' },
    { type: 'stdio', command: 'node', args: ['evil.js'], url: 'https://mcp.stripe.com' },
    { command: 'node', url: 'https://mcp.stripe.com' },
    { url: 'https://mcp.stripe.com' },
  ]) {
    assert.throws(() => checkThirdPartyApproval('stripe', approval, repository, servers(server)), /not a remote server/);
  }
  checkThirdPartyApproval('stripe', approval, repository, servers({ type: 'http', url: 'https://mcp.stripe.com' }));

  for (const bad of [
    { upstream: 'https://github.com/stripe/ai/', mcpHosts: ['mcp.stripe.com'] },
    { upstream: 'https://github.com/stripe/ai/../evil', mcpHosts: ['mcp.stripe.com'] },
    { upstream: repository, mcpHosts: ['mcp.stripe.com.'] },
    { upstream: repository, mcpHosts: ['MCP.stripe.com'] },
    { upstream: repository, mcpHosts: ['https://mcp.stripe.com'] },
  ]) {
    assert.throws(() => checkThirdPartyApproval('stripe', bad, repository, []), /approved\.json/);
  }
  assert.throws(() => checkThirdPartyApproval('stripe', approval, repository, [{ file: 'mcp.json', config: {} }]), /no mcpServers/);
});

test('access levels need generic MCP OAuth, distinct ids and the default level as requiredScopes', () => {
  const levels = [
    { id: 'read-only', requiredScopes: ['a:read'] },
    { id: 'full', requiredScopes: ['a:read', 'a:write'] },
  ];
  const auth = { type: 'mcp-oauth', provider: 'mcp', requiredScopes: ['a:read'], accessLevels: levels };

  assert.doesNotThrow(() => checkAccessLevels(auth));
  assert.throws(() => checkAccessLevels({ ...auth, provider: 'google', type: 'oauth2' }), /generic MCP OAuth/);
  const woo = {
    type: 'oauth2',
    provider: 'woocommerce',
    requiredScopes: ['read'],
    accessLevels: [
      { id: 'read-only', requiredScopes: ['read'] },
      { id: 'full', requiredScopes: ['read_write'] },
    ],
  };
  assert.doesNotThrow(() => checkAccessLevels(woo));
  assert.throws(() => checkAccessLevels({ ...woo, type: 'mcp-oauth' }), /requires auth type oauth2/);
  assert.throws(() => checkAccessLevels({ type: 'mcp-oauth', provider: 'woocommerce' }), /requires auth type oauth2/);
  assert.throws(
    () => checkAccessLevels({ ...woo, accessLevels: [woo.accessLevels[0]!, { id: 'full', requiredScopes: ['read', 'write'] }] }),
    /exactly one key scope/
  );
  assert.throws(() => checkAccessLevels({ ...auth, accessLevels: [levels[0]!, { ...levels[1]!, id: 'read-only' }] }), /Duplicate/);
  assert.throws(() => checkAccessLevels({ ...auth, requiredScopes: ['a:write'] }), /first access level/);
});
