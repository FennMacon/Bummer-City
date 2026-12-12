import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';
import { mkdtemp, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const pages = {
  home: 'Welcome to BCHS INTERNET HQ',
  about: 'History',
  bawg: 'BAWG',
  waffleCaper: 'The Great Waffle Caper',
  elections: 'Elections',
  voterguides: 'Voter Guides',
  issues: 'Issues',
  localgov: 'How Does Local Government Work?',
  civicengagement: 'Civic Engagement Opportunities',
  openmic: 'Bummer City Open Mic (BCOM)',
  upcomingcecevents: 'Upcoming Events',
  bcbc: 'Bummer City Billiards Club',
  leg: 'L . E . G .',
  eventslist: 'Events List',
  houseshow: 'House Show Theory and Practice',
  mctheprofessor: 'MCTheProfessor.GOV',
};

test('site sections', async t => {
  const outDir = await mkdtemp(resolve('node_modules/.site-test-'));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  await build({
    logLevel: 'warn',
    build: {
      ssr: 'src/App.jsx',
      outDir,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'app.mjs' } },
    },
  });
  const { default: App } = await import(pathToFileURL(resolve(outDir, 'app.mjs')));
  for (const [page, heading] of Object.entries(pages)) {
    await t.test(page, () => {
      const app = new App();
      app.state = { page };
      const content = renderToStaticMarkup(app.pageData());
      assert.ok(content.includes('>' + heading + '<'), heading);
      assert.doesNotMatch(content, />\s*words(?: maybe a link in a new tab)?\s*</i);
      if (page === 'eventslist') {
        assert.match(content, /Via Facebook/);
        assert.match(content, /Via a google doc/);
      }
      if (page === 'openmic') assert.match(content, /2nd Thursday of each month/);
      const html = renderToStaticMarkup(app.render());
      assert.match(html, /<nav>/);
      assert.match(html, /Bummer City Historical Society/);
      if (page === 'home') assert.equal(content.match(/<img /g).length, 11);
    });
  }
});
