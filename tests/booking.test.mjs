import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

test('home page booking CTAs link to the verified business email', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const links = [...html.matchAll(/<a\s+class="button button-primary button-book"\s+href="([^"]+)"\s*>Book Now\b/g)];
  assert.equal(links.length, 2);
  for (const [, href] of links) {
    const url = new URL(href);
    assert.equal(url.protocol, 'mailto:');
    assert.equal(url.pathname, 'tanveermansursyed1987@gmail.com');
    assert.equal(url.searchParams.get('subject'), 'Booking enquiry');
  }
  assert.match(html, /href="lessons\/"/);
  assert.match(html, /class="email-link" href="mailto:tanveermansursyed1987@gmail.com"/);
});
