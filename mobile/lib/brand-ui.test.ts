import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('移动端品牌与 Web 统一为 VeyaTV 和新标识', () => {
  const appConfig = JSON.parse(fs.readFileSync('app.json', 'utf8'));
  const ui = fs.readFileSync('components/ui.tsx', 'utf8');
  const agentTurn = fs.readFileSync('components/agent-turn.tsx', 'utf8');
  const me = fs.readFileSync('app/(tabs)/me.tsx', 'utf8');

  assert.equal(appConfig.expo.name, 'VeyaTV');
  assert.ok(ui.includes('brand-mark.png'), '应用内品牌标识未复用统一负形 V 资源');
  assert.ok(ui.includes('Veya<Text style={styles.brandTv}>TV</Text>'), '品牌字标未统一为 VeyaTV');
  assert.ok(agentTurn.includes('BrandMark'), 'Agent 对话头像仍在使用旧字标');
  assert.ok(!me.includes('VeyaFrame'), '账户页仍残留 VeyaFrame 旧名称');
  assert.ok(fs.existsSync('assets/images/brand-mark.png'));
});
