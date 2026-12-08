import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCard } from '../src/data/toCard.js';
test('Projects page maps MongoDB record to project card', () => {
  const card = toCard({_id:'db1',portfolioId:'aeruvo',title:'Aeruvo',description:'Weather app',tech:['React'],screenshots:[{src:'/image.webp'}]});
  assert.equal(card.id,'aeruvo'); assert.equal(card.name,'Aeruvo');
  assert.equal(card.tagline,'Weather app'); assert.equal(card.summary,'Weather app');
  assert.deepEqual(card.tech,['React']); assert.equal(card.screenshots.length,1);
});
test('Projects page supplies safe defaults for optional fields', () => {
  const card=toCard({_id:'db2',title:'Demo',completion:'2026-12-07T10:00:00Z'});
  assert.equal(card.id,'db2'); assert.equal(card.period,'2026-12-07');
  assert.equal(card.role,'Developer'); assert.equal(card.type,'Portfolio project');
  assert.deepEqual(card.tech,[]); assert.deepEqual(card.outcome,[]); assert.deepEqual(card.screenshots,[]);
});
test('Projects page preserves explicitly provided presentation data', () => {
  const card=toCard({_id:'3',title:'Demo',tagline:'Custom',description:'Description',period:'Fall 2026',role:'Engineer',type:'AI',outcome:['Result']});
  assert.equal(card.tagline,'Custom'); assert.equal(card.period,'Fall 2026');
  assert.equal(card.role,'Engineer'); assert.equal(card.type,'AI'); assert.deepEqual(card.outcome,['Result']);
});
