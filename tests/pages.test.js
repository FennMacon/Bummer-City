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
  openmic: 'Bummer City Open Mic',
  pastfeatures: 'Open Mic Past Features',
  pictures: 'Open Mic Pictures',
  bcbc: 'Bummer City Billiards Club',
  leg: 'Leg',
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
      const html = renderToStaticMarkup(app.render());
      assert.match(html, /<nav>/);
      assert.match(html, /Bummer City Historical Society/);
      if (page === 'home') assert.equal(content.match(/<img /g).length, 10);
    });
  }
});
