import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appJs = readFileSync(path.join(raiz, 'public', 'app.js'), 'utf8');
const indexHtml = readFileSync(path.join(raiz, 'public', 'index.html'), 'utf8');
const require = createRequire(import.meta.url);
const { AJUDA, chavePara } = require(path.join(raiz, 'public', 'ajuda.js'));

function bloco(inicio, fim) {
  const a = appJs.indexOf(inicio);
  assert.notEqual(a, -1, `não achei "${inicio}" em app.js`);
  return appJs.slice(a, appJs.indexOf(fim, a));
}
const visoes = [...bloco('const VIEW_META = {', '};').matchAll(/^\s+(\w+):\s+\{ label/gm)].map(m => m[1]);
const menus = [...bloco('const NAV_MENUS = [', '];').matchAll(/key: '(\w+)'/g)].map(m => m[1]);
const estados = [...new Set([...bloco('function statusOf', '\n}\n').matchAll(/'(retrying|failed|stalled|done|working|idle)'/g)].map(m => m[1]))];
const rotulosEvento = [...bloco('const KIND_LABEL = {', '}').matchAll(/'([\w-]+)': '(\w+)'/g)].map(m => ({ tipo: m[1], rotulo: m[2] }));
const filtrosTipo = [...bloco("const kinds = [", ']').matchAll(/'(\w+)'/g)].map(m => m[1]);
const filtrosArquivo = [...bloco('const arch = [', ';').matchAll(/\['(\w+)', '(\w+)'\]/g)].map(m => m[1]);
const comId = tag => [...indexHtml.matchAll(new RegExp(`<${tag}\\b[^>]*\\bid="([\\w-]+)"`, 'g'))].map(m => m[1]);

function explicado(desc, rotulo) {
  const chave = chavePara(desc);
  assert.ok(chave, `${rotulo}: nenhuma regra de ajuda cobre ${JSON.stringify(desc)}`);
  const item = AJUDA[chave];
  assert.ok(item, `${rotulo}: a chave "${chave}" não existe no dicionário`);
  assert.ok(item.titulo && item.titulo.trim().length >= 3, `${rotulo}: título vazio em "${chave}"`);
  assert.ok(item.texto && item.texto.trim().length >= 30, `${rotulo}: explicação curta demais em "${chave}"`);
  return chave;
}

test('o app.js ainda tem as estruturas que o teste lê', () => {
  assert.ok(visoes.length >= 20, `VIEW_META com ${visoes.length} visões`);
  assert.equal(menus.length, 4);
  assert.equal(estados.length, 6);
  assert.ok(rotulosEvento.length >= 5, `KIND_LABEL com ${rotulosEvento.length} tipos`);
});

test('cada visão do menu tem explicação própria', () => {
  const chaves = visoes.map(v => explicado({ tag: 'button', id: 'navitem-' + v, classes: ['navitem'], dataView: v }, 'visão ' + v));
  assert.equal(new Set(chaves).size, visoes.length, 'duas visões caíram na mesma explicação');
});

test('cada menu da barra tem explicação própria', () => {
  const chaves = menus.map(m => explicado({ tag: 'button', id: 'navBtn-' + m, classes: ['navgrp-btn'] }, 'menu ' + m));
  assert.equal(new Set(chaves).size, menus.length);
});

test('cada botão, seletor e controle com id no index.html tem explicação', () => {
  const ids = [...comId('button'), ...comId('select'), ...comId('input').filter(i => i === 'scrub')];
  assert.ok(ids.length >= 14, `só achei ${ids.length} controles no index.html`);
  for (const id of ids) explicado({ tag: 'button', id, classes: [] }, '#' + id);
});

test('cada estado de agente tem explicação própria', () => {
  const chaves = estados.map(e => explicado({ tag: 'span', classes: ['status', e] }, 'estado ' + e));
  assert.equal(new Set(chaves).size, estados.length);
});

test('cada tipo de evento do feed tem explicação própria', () => {
  const chaves = rotulosEvento.map(r => explicado({ tag: 'button', classes: ['on'], pai: '#kindToggles', texto: r.rotulo }, 'evento ' + r.tipo));
  assert.equal(new Set(chaves).size, rotulosEvento.length);
  for (const r of rotulosEvento) {
    assert.equal(chavePara({ tag: 'div', classes: ['lcard', 'k-' + r.tipo] }), 'evento-' + r.tipo, 'cartão da raia para ' + r.tipo);
  }
});

test('cards e botões montados em tempo de execução têm explicação', () => {
  const casos = [
    { tag: 'div', classes: ['fcard'], pai: 'fleet-grid' },
    { tag: 'button', classes: ['fcard-arch'] },
    { tag: 'button', classes: ['fcard-menu'] },
    { tag: 'div', classes: ['card', 'orchestrator'], pai: '#cards' },
    { tag: 'div', classes: ['card'], pai: '#cards' },
    { tag: 'div', classes: ['lcard', 'k-spawn'] },
    { tag: 'div', classes: ['mcard'] },
    { tag: 'div', classes: ['fp-tile'] },
    { tag: 'div', classes: ['ring-card'] },
    { tag: 'div', classes: ['utile'] },
    { tag: 'div', classes: ['pchip'] },
    { tag: 'button', classes: ['home-btn'] },
    { tag: 'button', classes: ['prune-chip'] },
    { tag: 'button', id: 'fpRefresh', classes: ['mini-btn'], pai: 'fp-toolbar', texto: '↻ refresh' },
    { tag: 'button', classes: ['on'], pai: '#triageSeg', texto: 'Open 2' },
    { tag: 'button', classes: [], pai: 'card-pop', texto: '— none —', dataProj: '' },
    { tag: 'button', classes: [], pai: 'card-pop', dataAct: 'pin' },
    { tag: 'button', classes: [], pai: 'card-pop', dataAct: 'archive' },
    { tag: 'button', classes: [], pai: 'card-pop', dataAct: 'note' },
    { tag: 'select', id: 'projSel', classes: [] },
    { tag: 'select', id: 'machineSel', classes: [] },
    { tag: 'div', id: 'bell', classes: ['bell'] },
    { tag: 'div', classes: ['live-pill'] },
  ];
  for (const c of casos) explicado(c, JSON.stringify(c));
});

test('cada filtro da lista de sessões tem explicação própria', () => {
  assert.equal(filtrosTipo.length, 4);
  assert.equal(filtrosArquivo.length, 3);
  const tipo = filtrosTipo.map(k => explicado({ tag: 'button', classes: [], pai: '#kindSeg', dataK: k }, 'filtro de tipo ' + k));
  const arq = filtrosArquivo.map(a => explicado({ tag: 'button', classes: [], pai: '#archSeg', dataA: a }, 'filtro de arquivo ' + a));
  assert.equal(new Set([...tipo, ...arq]).size, 7);
});

test('o orquestrador e o subagent recebem explicações diferentes', () => {
  const orq = chavePara({ tag: 'div', classes: ['card', 'orchestrator'], pai: '#cards' });
  const sub = chavePara({ tag: 'div', classes: ['card'], pai: '#cards' });
  assert.notEqual(orq, sub);
});

test('elemento desconhecido não recebe ajuda inventada', () => {
  assert.equal(chavePara({ tag: 'div', classes: ['qualquer-coisa'] }), null);
  assert.equal(chavePara({ tag: 'button', id: 'botao-que-nao-existe', classes: [] }), null);
});

test('o index.html carrega a folha de estilo e o script da ajuda', () => {
  assert.match(indexHtml, /<link rel="stylesheet" href="\/ajuda\.css">/);
  assert.match(indexHtml, /<script src="\/ajuda\.js"><\/script>/);
  assert.ok(indexHtml.indexOf('/ajuda.js') > indexHtml.indexOf('/app.js'), 'ajuda.js precisa vir depois do app.js');
});
