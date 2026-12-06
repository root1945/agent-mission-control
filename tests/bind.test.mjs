import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const ipDaRede = Object.values(os.networkInterfaces()).flat()
  .find(i => i && i.family === 'IPv4' && !i.internal)?.address || null;

function portaLivre() {
  return new Promise((ok, erro) => {
    const s = net.createServer();
    s.once('error', erro);
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => ok(port)); });
  });
}

function tentarConectar(host, port) {
  return new Promise(ok => {
    const c = net.connect({ host, port });
    const fim = r => { c.destroy(); ok(r); };
    c.setTimeout(3000, () => fim('timeout'));
    c.once('connect', () => fim('aberta'));
    c.once('error', e => fim(e.code));
  });
}

async function subir(extra = []) {
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'amc-bind-'));
  const port = await portaLivre();
  const child = spawn(process.execPath, [
    path.join(ROOT, 'server.js'), '--port', String(port),
    '--dir', path.join(tmp, 'projects'), '--codex-dir', path.join(tmp, 'codex'), ...extra,
  ], { stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, AMC_STATE_DIR: path.join(tmp, 'state'), AMC_HOST: '' } });
  let saida = '';
  await new Promise((ok, erro) => {
    const t = setTimeout(() => erro(new Error('servidor não subiu em 10s:\n' + saida)), 10000);
    const ler = d => { saida += d; if (saida.includes('Agent Mission Control →')) { clearTimeout(t); ok(); } };
    child.stdout.on('data', ler);
    child.stderr.on('data', ler);
    child.once('exit', code => { clearTimeout(t); erro(new Error(`servidor saiu com ${code}:\n${saida}`)); });
  });
  const parar = () => new Promise(ok => { child.once('exit', ok); child.kill(); rmSync(tmp, { recursive: true, force: true }); });
  return { port, parar, saida: () => saida };
}

test('por padrão o painel só atende no próprio computador', async t => {
  const s = await subir();
  t.after(s.parar);
  assert.equal(await tentarConectar('127.0.0.1', s.port), 'aberta');
  const r = await fetch(`http://127.0.0.1:${s.port}/`);
  assert.equal(r.status, 200);
  if (!ipDaRede) { t.diagnostic('sem interface de rede além do loopback: não deu para testar o acesso de fora'); return; }
  assert.equal(await tentarConectar(ipDaRede, s.port), 'ECONNREFUSED', `a porta está aberta em ${ipDaRede}`);
});

test('com --host 0.0.0.0 o hub continua alcançável pela rede', async t => {
  if (!ipDaRede) { t.skip('sem interface de rede além do loopback'); return; }
  const s = await subir(['--host', '0.0.0.0']);
  t.after(s.parar);
  assert.equal(await tentarConectar(ipDaRede, s.port), 'aberta');
  assert.match(s.saida(), /rede|network/i, 'o servidor deveria avisar que está exposto à rede');
});
