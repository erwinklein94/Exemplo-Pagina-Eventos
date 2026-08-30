import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  agenda,
  assetPath,
  faqs,
  siteUrl,
  speakers,
  tickets,
} from '../lib/event.ts';

await test('GitHub Pages assets have one repository prefix; local assets have none', () => {
  assert.equal(
    assetPath('/hero.webp', true),
    '/Exemplo-Pagina-Eventos/hero.webp',
  );
  assert.equal(assetPath('/hero.webp', false), '/hero.webp');
  assert.equal(
    siteUrl,
    'https://erwinklein94.github.io/Exemplo-Pagina-Eventos/',
  );
});

await test('the agenda contains eight unique chronological sessions in two periods', () => {
  assert.equal(agenda.length, 8);
  assert.equal(new Set(agenda.map((item) => item.time)).size, 8);
  assert.deepEqual(
    agenda.map((item) => item.time),
    agenda.map((item) => item.time).toSorted(),
  );
  assert.equal(agenda.filter((item) => item.period === 'morning').length, 4);
  assert.equal(agenda.filter((item) => item.period === 'afternoon').length, 4);
  assert.equal(
    agenda.filter((item) => item.type.includes('OFICINA')).length,
    2,
  );
  assert.equal(speakers.length, 3);
});

await test('ticket choices and FAQ anchors are distinct and complete', () => {
  assert.equal(
    new Set(tickets.map((ticket) => ticket.id)).size,
    tickets.length,
  );
  assert.equal(tickets.filter((ticket) => ticket.featured).length, 1);
  assert(
    tickets.every((ticket) => ticket.price > 0 && ticket.benefits.length === 4),
  );
  assert.equal(new Set(faqs.map((faq) => faq.id)).size, faqs.length);
  assert(
    faqs.find((faq) => faq.id === 'real-event')?.answer.includes('fictícios'),
  );
});

await test('downloaded calendar is explicitly fictitious and matches Sao Paulo date/time', () => {
  const calendar = readFileSync(
    new URL('../public/pulso-demo.ics', import.meta.url),
    'utf8',
  );
  assert(calendar.includes('DTSTART:20261114T120000Z'));
  assert(calendar.includes('DTEND:20261114T220000Z'));
  assert(calendar.includes('SUMMARY:[DEMONSTRACAO]'));
  assert(calendar.includes('STATUS:TENTATIVE'));
  assert.equal(new Date('2026-11-14T12:00:00Z').getUTCDay(), 6);
  assert.equal(
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      hourCycle: 'h23',
    }).format(new Date('2026-11-14T12:00:00Z')),
    '09',
  );
});
