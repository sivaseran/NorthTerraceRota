import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('staff display name refreshes for restored sessions and live changes without changing identity',()=>{
  const code=html.slice(html.indexOf('function renderStaffGreeting(){'),html.indexOf('async function loadStaffList(){'));
  const run=new Function('assert', `let loggedInPerson='Prashanthy', STAFF=[], STAFF_DISPLAY_NAMES={}; const greeting={}; const document={getElementById:()=>greeting}; function staffDisplayName(name){return STAFF_DISPLAY_NAMES[name]||name;} function hydrateStaffData(){} ${code} renderStaffGreeting(); assert.equal(greeting.textContent,'Prashanthy'); applyStaffListSnapshot({exists:()=>true,data:()=>({names:['Prashanthy'],displayNames:{Prashanthy:'A. Prakash'}})}); assert.equal(greeting.textContent,'A. Prakash'); assert.equal(loggedInPerson,'Prashanthy'); applyStaffListSnapshot({exists:()=>true,data:()=>({names:['Prashanthy'],displayNames:{Prashanthy:'New display name'}})}); assert.equal(greeting.textContent,'New display name');`); run(assert);
  assert.ok(html.includes("onSnapshot(doc(fbDb, 'rota', 'staff_list')"));
});
