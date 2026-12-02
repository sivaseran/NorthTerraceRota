import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('month navigation returns across year boundary and blocks past months',()=>{
  assert.match(html,/id="monthPrev"[^>]*disabled/);
  const fn=html.slice(html.indexOf('function canBrowsePreviousMonth('),html.indexOf('async function renderMonthView()'));
  const start=html.indexOf("document.getElementById('monthPrev').onclick");
  const handlers=html.slice(start,html.indexOf('// ============================================================',start));
  const run=new Function('assert', `let viewedYear=2026,viewedMonth=11; const fixed=new Date(2026,11,2); const nodes={monthPrev:{},monthNext:{}}; const document={getElementById:id=>nodes[id]}; function renderMonthView(){}; ${fn.replace('new Date()','fixed')} ${handlers} assert.equal(canBrowsePreviousMonth(),false); nodes.monthPrev.onclick(); assert.equal(viewedMonth,11); nodes.monthNext.onclick(); assert.equal(viewedYear,2027); assert.equal(viewedMonth,0); assert.equal(canBrowsePreviousMonth(),true); nodes.monthNext.onclick(); nodes.monthPrev.onclick(); nodes.monthPrev.onclick(); assert.equal(viewedYear,2026); assert.equal(viewedMonth,11); nodes.monthPrev.onclick(); assert.equal(viewedMonth,11); assert.equal(canBrowsePreviousMonth(new Date(2027,0,1)),false);`); run(assert);
});
