import test from 'node:test';
import assert from 'node:assert/strict';
import { getModeTerms } from '../src/ui/shell/terminology';
import { RIBBON_TABS, nextRibbonTab } from '../src/ui/shell/ribbonTabs';

test('istilah angka hanya birama dan ketukan', () => {
  const t = getModeTerms('angka');
  assert.equal(t.unit, 'Birama');
  assert.equal(t.beat, 'Ketukan');
  assert.equal(t.showKepatihan, false);
  assert.equal(t.showAngka, true);
});

test('istilah kepatihan hanya gatra dan sabetan', () => {
  const t = getModeTerms('kepatihan');
  assert.equal(t.unit, 'Gatra');
  assert.equal(t.beat, 'Sabetan');
  assert.equal(t.showAngka, false);
});

test('campuran menampilkan keduanya', () => {
  const t = getModeTerms('gabungan');
  assert.equal(t.showKepatihan, true);
  assert.equal(t.showAngka, true);
});

test('ada tepat sepuluh grup menu', () => {
  assert.equal(RIBBON_TABS.length, 10);
});

test('navigasi panah tab memutar dan membungkus', () => {
  const first = RIBBON_TABS[0].id;
  const last = RIBBON_TABS[RIBBON_TABS.length - 1].id;
  assert.equal(nextRibbonTab(first, 'ArrowLeft'), last);
  assert.equal(nextRibbonTab(last, 'ArrowRight'), first);
  assert.equal(nextRibbonTab(first, 'End'), last);
  assert.equal(nextRibbonTab(last, 'Home'), first);
});
