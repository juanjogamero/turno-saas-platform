import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';
const raw = readFileSync(new URL('../preview/index.html', import.meta.url));
const html = raw.toString('utf8');
const version = JSON.parse(readFileSync(new URL('../VERSION.json', import.meta.url), 'utf8'));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
test('versión coherente', () => { assert.equal(version.version,pkg.version); assert.equal(version.backend,false); });
test('integridad de la versión publicada', () => { assert.equal(createHash('sha256').update(raw).digest('hex'),version.preview_sha256 ?? version.reference_sha256); });
test('HTML en español y adaptable', () => { assert.match(html,/<html lang="es">/); assert.match(html,/name="viewport"/); assert.match(html,/#2447C6/); assert.match(html,/id="app"/); });
test('JavaScript integrado válido', () => { const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]; assert.ok(scripts.length); for(const [,script] of scripts)new vm.Script(script); });
test('flujos de referencia presentes (no prueba funcional)', () => { for(const name of ['openAppt','startBooking','sendQuote','publicView','portalView','render']) assert.match(html,new RegExp('function '+name+'\\(')); });

test('agenda rediseñada y controles conservados', () => { for(const name of ['agenda-redesign','agenda-date-picker','agenda-support','agenda-summary','Filtrar profesional','data-mode="day"','data-mode="list"','dropAppt','openGrid','openBlock','agendaList']) assert.ok(html.includes(name),name); });

test('composición de agenda y filtros de referencia', () => { for(const name of ['agenda-reference','reference-main-nav','reference-tabs','reference-search','reference-advanced','agendaLanes','applyAgendaFilters','data-hour','agendaFilterAttrs','setAgendaTab','setAgendaQuery']) assert.ok(html.includes(name),name); });

test('agenda conserva la navegación lateral común', () => { assert.ok(html.includes('const agendaLegacyBiz=biz;biz=agendaLegacyBiz;')); assert.ok(html.includes('agenda-reference agenda-with-sidebar')); assert.ok(html.includes('<aside class="sidebar">')); });

test('interfaz de producto sin barra de demostración', () => { assert.ok(!html.includes('<div class="demo">')); assert.ok(!html.includes("document.getElementById('switch').innerHTML")); assert.ok(html.includes('Entorno de pruebas')); assert.ok(html.includes('Volver al panel')); assert.ok(html.includes('calendar-command')); assert.ok(html.includes('Estado de la cita')); assert.equal(version.test_data,true); });

test('sistema editorial y resumen operativo', () => { for(const name of ['editor-overview','editor-primary','editor-rail','editor-metrics','function editorialChart','editorialLink','syncEditorialHeader','prefers-reduced-motion','Versión 0.4.1','max-width:1280px']) assert.ok(html.includes(name),name); });

test('espacios de trabajo específicos por sección', () => { for(const name of ['function workspaceTabs','function workspaceSection','module-workspace','module-pane','directory-tools','work-list','work-analytics','work-setup','work-public','workspaceSelection']) assert.ok(html.includes(name),name); });
