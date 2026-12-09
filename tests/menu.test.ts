import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { MENU } from '../src/app/data/menu.ts';

// Vérifie la carte après chaque modification de prix ou de plat.

test('chaque catégorie a un identifiant unique et une photo existante', () => {
  const ids = MENU.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const c of MENU) {
    assert.match(c.id, /^[a-z-]+$/, c.id);
    assert.ok(existsSync(`public/images/${c.image}.webp`), `photo manquante : ${c.image}.webp`);
    assert.ok(c.items.length > 0, `catégorie vide : ${c.id}`);
  }
});

test('pas de plat en double dans une catégorie (le panier les confondrait)', () => {
  for (const c of MENU) {
    const names = c.items.map((it) => it.name);
    assert.equal(new Set(names).size, names.length, c.id);
  }
});

test('les prix sont écrits « 3 500 » ou « 500 / 1 000 »', () => {
  for (const c of MENU) {
    for (const it of c.items) {
      assert.match(it.price, /^\d{1,3}( \d{3})*( \/ \d{1,3}( \d{3})*)*$/, `${c.id} / ${it.name} : « ${it.price} »`);
    }
  }
});

test('les catégories liées à l’accueil existent', () => {
  for (const id of ['tacos', 'burgers', 'kebabs', 'poulet', 'plats', 'glaces', 'best-deals', 'famille', 'supplements']) {
    assert.ok(MENU.some((c) => c.id === id), id);
  }
});
