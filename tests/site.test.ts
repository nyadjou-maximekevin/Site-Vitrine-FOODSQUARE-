import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPublicHoliday, todayHours, whatsappLink } from '../src/app/data/site.ts';

// Heure de Douala (UTC+1) exprimée en UTC : 8 h à Douala = 7 h UTC.
const douala = (iso: string) => new Date(new Date(`${iso}Z`).getTime() - 3600000);

test('mardi : ouvert de 7h00 à 22h00', () => {
  assert.equal(todayHours(douala('2026-12-08T06:59')).isOpen, false);
  assert.equal(todayHours(douala('2026-12-08T07:00')).isOpen, true);
  assert.equal(todayHours(douala('2026-12-08T21:59')).isOpen, true);
  assert.equal(todayHours(douala('2026-12-08T22:00')).isOpen, false);
  assert.equal(todayHours(douala('2026-12-08T12:00')).close, '22h00');
});

test('lundi : fermeture à 21h30', () => {
  const t = todayHours(douala('2026-12-07T21:30'));
  assert.equal(t.close, '21h30');
  assert.equal(t.isOpen, false);
});

test('jours fériés : fermeture à 21h30', () => {
  assert.equal(todayHours(douala('2026-12-25T12:00')).close, '21h30'); // Noël
  assert.equal(todayHours(douala('2026-05-20T12:00')).close, '21h30'); // Fête nationale
  assert.equal(todayHours(douala('2026-12-26T12:00')).close, '22h00');
});

test('fêtes liées à Pâques', () => {
  // Pâques 2026 : 5 avril ; 2027 : 28 mars.
  assert.ok(isPublicHoliday(new Date(2026, 3, 3))); // Vendredi saint
  assert.ok(isPublicHoliday(new Date(2026, 4, 14))); // Ascension
  assert.ok(isPublicHoliday(new Date(2027, 2, 26)));
  assert.ok(isPublicHoliday(new Date(2027, 4, 6)));
  assert.ok(!isPublicHoliday(new Date(2026, 3, 5)));
});

test('lien WhatsApp encodé', () => {
  assert.equal(whatsappLink(), 'https://wa.me/237678363656');
  assert.match(whatsappLink('Bonjour & merci\n2 x Tacos'), /\?text=Bonjour%20%26%20merci%0A2%20x%20Tacos$/);
});
