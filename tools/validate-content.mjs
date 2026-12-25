/*
  Valida o conteúdo do presente: contagens, textos vazios e placeholders.
  Uso: node tools/validate-content.mjs
*/
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', 'assets', 'js', 'content.js'), 'utf8');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(src, sandbox);
const C = sandbox.NATAL_CONTENT;

let fail = 0;
function check(ok, msg) {
  console.log((ok ? 'ok   ' : 'FALHA') + ' ' + msg);
  if (!ok) fail++;
}
const nonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;
const noPlaceholder = (s) => !(/\[\[/.test(s) || /\bTODO\b/.test(s) || /lorem ipsum/i.test(s));

check(!!C, 'NATAL_CONTENT carregou');
check(nonEmpty(C.aberturaFrase), 'frase de abertura presente');
check(noPlaceholder(C.aberturaFrase), 'abertura sem placeholder');
check(Array.isArray(C.presentes) && C.presentes.length === 12, `12 presentes (${(C.presentes || []).length})`);
check(Array.isArray(C.enfeites) && C.enfeites.length === 12, `12 enfeites (${(C.enfeites || []).length})`);
for (const p of C.presentes || []) {
  check(nonEmpty(p.titulo) && nonEmpty(p.texto) && nonEmpty(p.icon), `presente ${p.id}: título/texto/ícone`);
  check(noPlaceholder(p.titulo + p.texto), `presente ${p.id}: sem placeholder`);
}
for (const o of C.enfeites || []) {
  check(nonEmpty(o.titulo) && nonEmpty(o.texto) && nonEmpty(o.icon), `enfeite ${o.id}: título/texto/ícone`);
  check(typeof o.x === 'number' && typeof o.y === 'number' && o.x >= 0 && o.x <= 100 && o.y >= 0 && o.y <= 100, `enfeite ${o.id}: posição válida`);
}
check(nonEmpty(C.carta?.saudacao) && (C.carta?.paragrafos || []).length >= 3, 'carta com saudação e parágrafos');
check(nonEmpty(C.carta?.assinatura), 'carta assinada');
check(nonEmpty(C.finalTexto) && nonEmpty(C.finalAssinatura), 'mensagem final completa');
check(noPlaceholder(JSON.stringify(C)), 'conteúdo inteiro sem placeholder');

if (fail) { console.error(`\n${fail} falha(s).`); process.exit(1); }
console.log('\nConteúdo válido: 12 presentes, 12 enfeites, carta e final completos.');
