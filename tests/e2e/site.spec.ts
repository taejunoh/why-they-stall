import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { problemSchema } from '../../src/schema';

/**
 * One row for each entry, in the order of the registry in `src/demos/index.ts`.
 * `noPlayback` marks an entry with `durationMs: 0`: no Play button, no timeline.
 */
const ENTRIES = [
  {
    url: '/it-feels-slow',
    title: 'It feels slow',
    evidence: 'Evidence: Conditional. Extended to interfaces.',
    sources: 8,
    quoted: '"Reserving…"',
    slider: 'Time until the screen responds',
    duration: '4500',
    keys: {
      initial: '2.0 seconds',
      left: '1.9 seconds',
      home: '0.0 seconds',
      end: '3.0 seconds',
      announced: '3.0 seconds',
    },
    change: { value: '1', showAt: 4500, state: 'ended', playFrom: 800 },
    announce: { value: '0.5', described: '0.5 seconds', announced: '0.5 seconds after the tap' },
  },
  {
    url: '/they-stall-at-a-choice',
    title: 'They stall at a choice',
    evidence: 'Evidence: Mixed. Extended to interfaces.',
    sources: 12,
    quoted: '"Drilling overhead."',
    slider: 'Differences to weigh',
    duration: '5000',
    keys: {
      initial: '4 differences',
      left: '3 differences',
      home: '1 difference',
      end: '4 differences',
      announced: 'Weight, battery, noise, and wait matter.',
    },
    change: { value: '3', showAt: 2600, state: 'paused', playFrom: 2600 },
    announce: {
      value: '2',
      described: 'Weight and battery matter.',
      announced: 'Elm comes first on one, Oak on the other.',
    },
  },
  {
    url: '/they-miss-the-control',
    title: 'They miss the control',
    evidence: 'Evidence: Strong. Tested in interfaces.',
    sources: 12,
    quoted: '"Reserved."',
    slider: 'Button height',
    duration: '4500',
    keys: {
      initial: '4 millimeters', left: '2 millimeters',
      home: '2 millimeters', end: '10 millimeters',
      announced: 'At 10 mm, the model puts 0.2% of taps outside the button.',
    },
    change: { value: '8', showAt: 4500, state: 'ended', playFrom: 0 },
    announce: { value: '2', described: 'At 2 mm', announced: 'In the study behind it, 28% missed.' },
  },
  {
    url: '/they-quit-partway',
    title: 'They quit partway',
    evidence: 'Evidence: Conditional. Tested in interfaces.',
    sources: 4,
    quoted: '"60%"',
    slider: 'What the bar shows at halfway',
    duration: '5000',
    keys: {
      initial: '20 percent', left: '10 percent',
      home: '10 percent', end: '50 percent',
      announced: 'It matches the work all the way.',
    },
    change: { value: '40', showAt: 2400, state: 'paused', playFrom: 0 },
    announce: {
      value: '30',
      described: 'the bar shows 30%',
      announced: 'The second half moves it the other 70%.',
    },
    absent: ['car wash', '19%', '34%'],
  },
  {
    url: '/they-forget-between-screens',
    title: 'They forget between screens',
    evidence: 'Evidence: Strong. Extended to interfaces.',
    sources: 11,
    quoted: '"Filled in from your reservation."',
    slider: 'Details to carry over',
    duration: '4500',
    keys: {
      initial: '5 details', left: '4 details',
      home: '1 detail', end: '6 details',
      announced: 'The pickup form asks for six details',
    },
    change: { value: '3', showAt: 4500, state: 'ended', playFrom: 1000 },
    announce: {
      value: '2',
      described: 'shelf and locker',
      announced: 'both are held only in memory',
    },
  },
  {
    url: '/they-didnt-notice-the-change',
    title: "They didn't notice the change",
    evidence: 'Evidence: Strong. Tested in interfaces.',
    sources: 5,
    quoted: '"Pickup moved from 5 pm to 3 pm."',
    slider: 'Blank before the new screen',
    duration: '5000',
    keys: {
      initial: '0.5 seconds', left: '0.1 seconds',
      home: 'No blank', end: '0.5 seconds',
      announced: 'The screen goes blank for 0.5 seconds',
    },
    change: { value: '1', showAt: 5000, state: 'ended', playFrom: 0 },
    announce: {
      value: '0',
      described: 'the other five rows stay still',
      announced: 'One row of six changes.',
    },
  },
  {
    url: '/it-isnt-clear-what-belongs-together',
    title: "It isn't clear what belongs together",
    evidence: 'Evidence: Strong. Extended to interfaces.',
    sources: 8,
    quoted: '"Return"',
    slider: "Label's gap to its own date",
    noPlayback: true,
    duration: '0',
    keys: {
      initial: '5 units below, 19 units above', left: '5 units below, 19 units above',
      home: '5 units below, 19 units above', end: '19 units below, 5 units above',
      announced: 'It is nearer the date above, which is not its own.',
    },
    change: { value: '12', still: 1, described: '12 units from the date below' },
    announce: {
      value: '12',
      described: '12 units',
      announced: 'The spacing does not say which one it belongs to.',
    },
  },
  {
    url: '/they-accept-whats-preset',
    title: "They accept what's preset",
    evidence: 'Evidence: Conditional. Tested in interfaces.',
    sources: 11,
    quoted: '"Choose one to save."',
    slider: 'Preset answer',
    noPlayback: true,
    duration: '0',
    keys: {
      initial: 'Remind me', left: 'Neither',
      home: "Don't remind me", end: 'Remind me',
      announced: 'so the app records "Reminder on."',
    },
    change: { value: '0', still: 1, described: '"Don\'t remind me" is selected' },
    announce: { value: '1', described: 'Neither option is selected', announced: 'asks for a choice' },
  },
  {
    url: '/they-click-through-the-warning',
    title: 'They click through the warning',
    evidence: 'Evidence: Conditional. Tested in interfaces.',
    sources: 7,
    quoted: '"Put this drill aside for repair."',
    slider: 'Same-looking dialogs before this one',
    duration: '5000',
    keys: {
      initial: '20 dialogs', left: '3 dialogs',
      home: '1 dialog', end: '20 dialogs',
      announced: 'Twenty dialogs in a row say "Repair needed: No."',
    },
    change: { value: '1', showAt: 5000, state: 'ended', playFrom: 0 },
    announce: { value: '0', described: 'One dialog says', announced: 'One line is different.' },
    // The workshop-draft figures.
    absent: ['55%', '76%'],
  },
  {
    url: '/it-isnt-clear-whats-tappable',
    title: "It isn't clear what's tappable",
    evidence: 'Evidence: Thin. Tested in interfaces.',
    sources: 7,
    quoted: '"Renewal"',
    slider: 'Edge around the control',
    noPlayback: true,
    duration: '0',
    keys: {
      initial: 'No edge', left: 'No edge',
      home: 'No edge', end: 'Fill',
      announced: 'It has a light fill',
    },
    change: { value: '1', still: 1, described: 'It has an outline' },
    announce: {
      value: '2',
      described: 'It has a light fill',
      announced: 'none of the four plain lines looks the same',
    },
  },
];

const demo = (page: Page) => page.locator('[data-demo]');

/** Counts every DOM change in the player from now on. A redraw counts, even to the same picture. */
const watchRedraws = (page: Page) =>
  page.locator('.player').evaluate((player) => {
    const counted = window as any;
    counted.redraws = 0;
    new MutationObserver((records) => (counted.redraws += records.length)).observe(player, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    });
  });
const redraws = (page: Page) => page.evaluate(() => (window as any).redraws as number);
const slider = (page: Page, name: string) => page.getByRole('slider', { name });

async function open(page: Page, url: string) {
  await page.goto(url);
  await expect(demo(page)).toHaveClass(/is-live/);
}

test.describe('pages', () => {
  test('shows the site name and a description on every page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Why They Stall');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Why They Stall');
    for (const url of ['/', '/check', '/about', ...ENTRIES.map((entry) => entry.url)]) {
      await page.goto(url);
      await expect(page).toHaveTitle(/Why They Stall$/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S{3,}/);
      const path = url === '/' ? '/' : `${url}/`;
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://whytheystall.taejunoh.com${path}`,
      );
    }
  });

  test('has a link preview image on every page', async ({ page, request }) => {
    for (const url of ['/', '/check', '/about', ...ENTRIES.map((entry) => entry.url)]) {
      await page.goto(url);
      const entry = ENTRIES.find((e) => e.url === url);
      const meta = (name: string) =>
        page.locator(`meta[property="${name}"], meta[name="${name}"]`).getAttribute('content');

      const image = `https://whytheystall.taejunoh.com/og/${entry ? url.slice(1) : 'home'}.png`;
      expect(await meta('og:image')).toBe(image);
      expect(await meta('twitter:image')).toBe(image);
      expect(await meta('og:image:width')).toBe('1200');
      expect(await meta('og:image:height')).toBe('630');
      expect(await meta('og:image:alt')).toMatch(new RegExp(`^${entry?.title ?? 'Why They Stall'}\\. \\S`));
      expect(await meta('og:type')).toBe(entry ? 'article' : 'website');
      expect(await meta('og:url')).toBe(await page.locator('link[rel="canonical"]').getAttribute('href'));
      expect(await meta('twitter:card')).toBe('summary_large_image');

      const response = await request.get(new URL(image).pathname);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toBe('image/png');
    }
  });

  test('home lists every entry', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main a')).toHaveCount(ENTRIES.length);
    await expect(page.locator('main a .title')).toHaveText(ENTRIES.map((entry) => entry.title));
    for (const { title } of ENTRIES) {
      await page.goto('/');
      await page.getByRole('link', { name: new RegExp(title) }).click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    }
  });

  test('home links to the check and about pages', async ({ page }) => {
    for (const [name, url] of [['Check your app', '/check'], ['About', '/about']]) {
      await page.goto('/');
      await page.getByRole('link', { name, exact: true }).click();
      await expect(page).toHaveURL(url);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(name);
    }
  });

  test('the second entry says which sections of a source were read', async ({ page }) => {
    await page.goto('/they-stall-at-a-choice');
    await expect(page.locator('.sources li').first()).toContainText(
      'Relevant sections read: Study 1; parts of Studies 2 and 3.',
    );
  });

  test('makes no requests to other hosts', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol !== 'data:' && url.hostname !== 'localhost') external.push(url.href);
    });
    for (const { url } of ENTRIES) await open(page, url);
    for (const url of ['/', '/check', '/about']) {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
    }
    expect(external).toEqual([]);
  });
});

for (const entry of ENTRIES) {
  const { url, evidence, sources, quoted, duration, keys, change, announce } = entry;
  const name = entry.slider;
  const playback = !('noPlayback' in entry);

  test.describe(url, () => {
    test.describe('page', () => {
      test('links to all the questions and to the rating definitions', async ({ page }) => {
        await page.goto(url);
        await page.getByRole('link', { name: 'See all the questions' }).click();
        await expect(page).toHaveURL('/check');
        await page.goto(url);
        await page.getByRole('link', { name: 'How the ratings work' }).click();
        await expect(page).toHaveURL('/about#ratings');
        await expect(page.locator('#ratings')).toBeInViewport();
      });

      test('entry follows the section order and shows no draft note', async ({ page }) => {
        await page.goto(url);
        await expect(page.locator('h2')).toHaveText([
          'Why it happens',
          'What to do',
          'Example (fictional app)',
          evidence,
          'When not to use this',
          'Check your app',
          'Sources',
        ]);
        await expect(page.locator('.status')).toHaveCount(0);
        await expect(page.locator('.sources li')).toHaveCount(sources);
        await expect(page.locator('main')).toContainText(quoted);
        expect(await page.locator('body').innerText()).not.toContain('—');
        const html = await page.content();
        for (const withheld of ('absent' in entry ? entry.absent : undefined) ?? []) {
          expect(html).not.toContain(withheld);
        }
      });
    });

    if (playback) {
      test.describe('playback', () => {
        test('plays once when visible', async ({ page }) => {
          await open(page, url);
          await page.locator('[data-stage]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
          await expect(demo(page)).toHaveAttribute('data-state', 'playing');
          await expect(demo(page)).toHaveAttribute('data-state', 'ended', { timeout: 8000 });
          await page.keyboard.press('End');
          await page.waitForTimeout(200);
          await page.keyboard.press('Home');
          await page.waitForTimeout(500);
          await expect(demo(page)).toHaveAttribute('data-state', 'ended');
          await expect(page.getByRole('button', { name: 'Replay' })).toBeVisible();
          await expect(page.locator('.stills')).toBeHidden();
        });

        test(`a slider change shows t = ${change.showAt}, then plays once from ${change.playFrom}`, async ({
          page,
        }) => {
          await open(page, url);
          await page.locator('[data-stage]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
          await expect(demo(page)).toHaveAttribute('data-state', 'ended', { timeout: 8000 });
          const immediately = await slider(page, name).evaluate((input: HTMLInputElement, value) => {
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            const root = input.closest<HTMLElement>('[data-demo]')!;
            return { t: root.dataset.t, state: root.dataset.state };
          }, change.value);
          expect(immediately).toEqual({ t: String(change.showAt), state: change.state });
          await expect(demo(page)).toHaveAttribute('data-state', 'playing');
          const t = Number(await demo(page).getAttribute('data-t'));
          expect(t).toBeGreaterThanOrEqual(change.playFrom!);
          expect(t).toBeLessThan(Number(duration));
          await expect(demo(page)).toHaveAttribute('data-state', 'ended', { timeout: 8000 });
        });

        test('pauses when the tab is hidden', async ({ page }) => {
          await open(page, url);
          await page.locator('[data-stage]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
          await expect(demo(page)).toHaveAttribute('data-state', 'playing');
          await page.evaluate(() => {
            Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
            document.dispatchEvent(new Event('visibilitychange'));
          });
          await expect(demo(page)).toHaveAttribute('data-state', 'paused');
          const t = await demo(page).getAttribute('data-t');
          await page.waitForTimeout(300);
          await expect(demo(page)).toHaveAttribute('data-t', t!);
        });
      });
    } else {
      test.describe('no playback', () => {
        test('has no Play button and no timeline', async ({ page }) => {
          await open(page, url);
          await expect(page.locator('[data-play], [data-timeline], .timeline')).toHaveCount(0);
          await expect(demo(page).getByRole('button')).toHaveCount(0);
          await expect(page.getByRole('slider', { name: 'Timeline' })).toHaveCount(0);
          await expect(demo(page).getByRole('slider')).toHaveCount(1);
        });

        test('nothing changes without input, once in view', async ({ page }) => {
          await open(page, url);
          await watchRedraws(page);
          await page.locator('[data-stage]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
          await page.waitForTimeout(1000);
          expect(await redraws(page)).toBe(0);
          await expect(page.locator('.stills')).toBeHidden();
        });

        test('a slider change updates the drawing and text at once, then stays', async ({ page }) => {
          await open(page, url);
          await page.locator('[data-stage]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
          // The still at this value, as the same browser serializes it.
          const expected = await page.locator('.stills figure [role="img"]').nth(change.still!).innerHTML();
          const immediately = await slider(page, name).evaluate((input: HTMLInputElement, value) => {
            const root = input.closest<HTMLElement>('[data-demo]')!;
            const read = () => ({
              drawing: root.querySelector('[data-stage]')!.innerHTML,
              value: root.querySelector('[data-cause-value]')!.textContent,
              description: root.querySelector('[data-describe]')!.textContent,
            });
            const before = read();
            input.value = value;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            return { before, after: read() };
          }, change.value);
          expect(immediately.after.drawing).toBe(expected);
          expect(immediately.after.drawing).not.toBe(immediately.before.drawing);
          expect(immediately.after.value).not.toBe(immediately.before.value);
          expect(immediately.after.description).toContain(change.described);
          await watchRedraws(page);
          await page.waitForTimeout(1000);
          expect(await redraws(page)).toBe(0);
        });
      });
    }

    test('announces the description on change, not on every input', async ({ page }) => {
      await open(page, url);
      const announcer = page.locator('[data-announce]');
      await slider(page, name).evaluate((input: HTMLInputElement, value) => {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, announce.value);
      await expect(page.locator('[data-describe]')).toContainText(announce.described);
      await expect(announcer).toHaveText('');
      await slider(page, name).dispatchEvent('change');
      await expect(announcer).toContainText(announce.announced);
      await expect(announcer).toHaveAttribute('aria-live', 'polite');
    });

    test.describe('reduced motion', () => {
      test.use({ contextOptions: { reducedMotion: 'reduce' } });

      const title = playback
        ? 'no autoplay; stills shown; slider only seeks; plays on request'
        : 'stills shown; the slider still updates the drawing';
      test(title, async ({ page }) => {
        await open(page, url);
        await expect(page.locator('.stills figure')).toHaveCount(3);
        await expect(page.locator('.stills')).toBeVisible();
        await page.waitForTimeout(700);
        await expect(demo(page)).toHaveAttribute('data-state', 'ended');
        await expect(demo(page)).toHaveAttribute('data-t', duration);

        await slider(page, name).focus();
        const drawing = await page.locator('[data-stage]').innerHTML();
        // A slider at its minimum can only move right.
        await page.keyboard.press(!playback && keys.initial === keys.home ? 'ArrowRight' : 'ArrowLeft');
        if (!playback) expect(await page.locator('[data-stage]').innerHTML()).not.toBe(drawing);
        await page.waitForTimeout(700);
        await expect(demo(page)).toHaveAttribute('data-state', 'ended');
        await expect(demo(page)).toHaveAttribute('data-t', duration);

        if (!playback) {
          await expect(demo(page).getByRole('button')).toHaveCount(0);
          return;
        }
        await page.getByRole('button', { name: 'Replay' }).click();
        await expect(demo(page)).toHaveAttribute('data-state', 'playing');
      });
    });

    test('every control works from the keyboard', async ({ page }) => {
      await open(page, url);
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'All problems' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(slider(page, name)).toBeFocused();
      await expect(slider(page, name)).toHaveAttribute('aria-valuetext', keys.initial);
      await page.keyboard.press('ArrowLeft');
      await expect(slider(page, name)).toHaveAttribute('aria-valuetext', keys.left);
      await page.keyboard.press('Home');
      await expect(slider(page, name)).toHaveAttribute('aria-valuetext', keys.home);
      await page.keyboard.press('End');
      await expect(slider(page, name)).toHaveAttribute('aria-valuetext', keys.end);
      await expect(page.locator('[data-announce]')).toContainText(keys.announced);

      await page.keyboard.press('Tab');
      if (!playback) {
        // The slider was the only control, so focus has left the player.
        await expect(slider(page, name)).not.toBeFocused();
        await expect(page.locator('.player :focus')).toHaveCount(0);
        return;
      }
      const button = page.locator('[data-play]');
      await expect(button).toBeFocused();
      // The last key press started a replay, which can run longer than the default wait.
      await expect(button).toHaveText('Replay', { timeout: 8000 });
      await page.keyboard.press('Enter');
      await expect(button).toHaveText('Pause');
      // Let the timeline leave 0, so that Home has something to change.
      await expect.poll(async () => Number(await demo(page).getAttribute('data-t'))).toBeGreaterThan(200);
      await page.keyboard.press('Space');
      await expect(button).toHaveText('Play');

      await page.keyboard.press('Tab');
      await expect(page.getByRole('slider', { name: 'Timeline' })).toBeFocused();
      await page.keyboard.press('Home');
      await expect(demo(page)).toHaveAttribute('data-t', '0');
      await page.keyboard.press('ArrowRight');
      await expect(demo(page)).toHaveAttribute('data-t', '100');
    });

    test.describe('without JavaScript', () => {
      test.use({ javaScriptEnabled: false });

      test('stills and copy remain', async ({ page }) => {
        await page.goto(url);
        await expect(page.locator('.stills figure [role="img"] > svg')).toHaveCount(3);
        await expect(page.locator('.stills figure').first()).toBeVisible();
        await expect(page.locator('.player')).toBeHidden();
        await expect(page.getByRole('heading', { name: 'What to do' })).toBeVisible();
        await expect(page.getByText('Illustration, not evidence.')).toBeVisible();
      });
    });

    test.describe('first paint', () => {
      test('never shows the stills before the player loads', async ({ page }) => {
        await page.addInitScript(() => {
          const seen: boolean[] = ((window as any).stillsSeen = []);
          const check = () => {
            const el = document.querySelector('.stills');
            if (el) seen.push(el.getClientRects().length > 0);
            requestAnimationFrame(check);
          };
          requestAnimationFrame(check);
        });
        await page.goto(url);
        await expect(page.locator('[data-demo]')).toHaveClass(/is-live/);
        const seen = await page.evaluate(() => (window as any).stillsSeen as boolean[]);
        expect(seen.length).toBeGreaterThan(0);
        expect(seen).not.toContain(true);
      });

      const title = playback
        ? 'waits until the trace is on screen before playing'
        : 'starts nothing when the trace comes on screen';
      test(title, async ({ page }) => {
        await page.setViewportSize({ width: 1200, height: 640 });
        await page.goto(url);
        await expect(demo(page)).toHaveClass(/is-live/);
        if (!playback) await watchRedraws(page);
        await page.waitForTimeout(500);
        await expect(demo(page)).toHaveAttribute('data-t', '0');
        await page.locator('[data-stage]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
        if (!playback) {
          await page.waitForTimeout(1000);
          expect(await redraws(page)).toBe(0);
          return;
        }
        await expect(demo(page)).toHaveAttribute('data-state', 'playing');
      });
    });
  });
}

/** The `check` question of each entry, read from its frontmatter. */
const QUESTIONS = ENTRIES.map(({ url }) => {
  const source = readFileSync(`src/content/problems${url}.mdx`, 'utf8');
  return JSON.parse(source.match(/^check: (".*")$/m)![1]) as string;
});

const MARKDOWN = [
  '# Check your app',
  ...ENTRIES.map(({ title }, i) => `- [ ] **${title}**: ${QUESTIONS[i]}`),
].join('\n');

test.describe('/check', () => {
  const button = (page: Page) => page.locator('[data-copy]');
  const fallback = (page: Page) => page.getByRole('textbox', { name: /Copying did not work/ });

  test('lists every question in the order of the entries', async ({ page }) => {
    await page.goto('/check');
    await expect(page).toHaveTitle('Check your app · Why They Stall');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Check your app');
    await expect(page.locator('.checks li a')).toHaveText(ENTRIES.map((entry) => entry.title));
    await expect(page.locator('.checks li p')).toHaveText(QUESTIONS);
    expect(QUESTIONS).toHaveLength(10);
    for (const [i, { url }] of ENTRIES.entries()) {
      await expect(page.locator('.checks li a').nth(i)).toHaveAttribute('href', url);
    }
    await expect(fallback(page)).toBeHidden();
    expect(await page.locator('body').innerText()).not.toContain('—');
  });

  test('copies the list as Markdown and says so for a while', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/check');
    await button(page).click();
    await expect(button(page)).toHaveText('Copied');
    await expect(page.getByRole('status')).toHaveText('Copied');
    await expect(page.getByRole('status')).toHaveAttribute('aria-live', 'polite');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(MARKDOWN);
    await expect(button(page)).toHaveText('Copy as Markdown');
    await expect(page.getByRole('status')).toHaveText('');
    await expect(fallback(page)).toBeHidden();
  });

  for (const clipboard of ['refused', 'unavailable']) {
    test(`shows the Markdown, selected, when the clipboard is ${clipboard}`, async ({ page }) => {
      await page.addInitScript((clipboard) => {
        const refuses = { writeText: () => Promise.reject(new DOMException('', 'NotAllowedError')) };
        Object.defineProperty(navigator, 'clipboard', {
          value: clipboard === 'refused' ? refuses : undefined,
        });
      }, clipboard);
      await page.goto('/check');
      await button(page).click();
      await expect(fallback(page)).toBeFocused();
      await expect(fallback(page)).toHaveValue(MARKDOWN);
      await expect(fallback(page)).toHaveAttribute('readonly', '');
      expect(
        await fallback(page).evaluate((el: HTMLTextAreaElement) =>
          el.value.slice(el.selectionStart, el.selectionEnd),
        ),
      ).toBe(MARKDOWN);
      await expect(button(page)).toHaveText('Copy as Markdown');
    });
  }

  test('works from the keyboard', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/check');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'All problems' })).toBeFocused();
    for (const { title } of ENTRIES) {
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: title, exact: true })).toBeFocused();
    }
    await page.keyboard.press('Tab');
    await expect(button(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(button(page)).toHaveText('Copied');
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('keeps the list and hides the button', async ({ page }) => {
      await page.goto('/check');
      await expect(page.locator('.checks li')).toHaveCount(ENTRIES.length);
      await expect(page.locator('.checks li p').first()).toBeVisible();
      await expect(button(page)).toBeHidden();
      await expect(fallback(page)).toBeHidden();
    });
  });
});

test.describe('/about', () => {
  test('defines every rating in the schema', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle('About · Why They Stall');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('About');
    await expect(page.locator('.ratings dt')).toHaveText([...problemSchema.shape.rating.options]);
    await expect(page.locator('.ratings dd')).toHaveCount(problemSchema.shape.rating.options.length);
    await expect(page.locator('h2')).toHaveText([
      'How the ratings work',
      'How sources are checked',
      'What the demos show',
      'How this site was made',
      'Corrections',
    ]);
    await expect(page.locator('main')).toContainText('This site was made with AI.');
    expect(await page.locator('body').innerText()).not.toContain('—');
  });

  test('works from the keyboard', async ({ page }) => {
    await page.goto('/about');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'All problems' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'the page about small buttons' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/they-miss-the-control');
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('keeps the text', async ({ page }) => {
      await page.goto('/about');
      await expect(page.locator('.ratings dt').first()).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Corrections' })).toBeVisible();
    });
  });
});

test.describe('at 360 px', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const url of ['/', '/check', '/about', ...ENTRIES.map((entry) => entry.url)]) {
    test(`no overflow, 44 px targets, readable drawing: ${url}`, async ({ page }) => {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      const report = await page.evaluate(() => {
        const visible = (el: Element) => el.getClientRects().length > 0;
        const small = [
          ...document.querySelectorAll('button, input, .site-nav a, .problems a, .checks a'),
        ]
          .filter(visible)
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.height < 44 || r.width < 44).length;
        const textSizes = [...document.querySelectorAll('svg text')].filter(visible).map((el) => {
          const svg = el.closest('svg')!;
          const scale = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width;
          return Number(el.getAttribute('font-size')) * scale;
        });
        return {
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          small,
          minText: textSizes.length ? Math.min(...textSizes) : null,
        };
      });
      expect(report.overflow).toBeLessThanOrEqual(0);
      expect(report.small).toBe(0);
      if (report.minText !== null) expect(report.minText).toBeGreaterThanOrEqual(12);
    });
  }
});

/** 25% of a 341 x 256 px block (WCAG 2.3.1). */
const FLASH_AREA_LIMIT = 21824;

/**
 * The pixels that could flash across every timeline stop and slider position. One pixel's range over
 * all frames covers every order of scrubbing and dragging.
 */
for (const url of [
  '/they-forget-between-screens',
  '/they-didnt-notice-the-change',
  '/they-click-through-the-warning',
  '/it-isnt-clear-whats-tappable',
]) {
  test.describe(`flash area: ${url}`, () => {
    test.use({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 1 });

    test('stays under the limit at every timeline stop and slider position', async ({ page }) => {
      // A scan can take over a minute while other tests run beside it.
      test.setTimeout(120_000);
      await open(page, url);
      const stage = page.locator('[data-stage]');
      // Measured in the page: a running playback replaces the <svg> on every frame.
      expect(await stage.evaluate((el) => el.querySelector('svg')!.getBoundingClientRect().width)).toBe(360);

      const { values, duration } = await page.locator('[data-demo]').evaluate((root) => {
        const cause = root.querySelector<HTMLInputElement>('[data-cause]')!;
        // Left out of the page when the demo has no playback.
        const timeline = root.querySelector<HTMLInputElement>('[data-timeline]');
        const min = Number(cause.min);
        return {
          values: Array.from({ length: Number(cause.max) - min + 1 }, (_, i) => min + i),
          duration: Number(timeline?.max ?? 0),
        };
      });

      for (const value of values) {
        for (let t = 0; t <= duration; t += 100) {
          // Real input events. The timeline event cancels the pending replay.
          await page.locator('[data-demo]').evaluate(
            (root, [value, t]) => {
              for (const [name, next] of [['cause', value], ['timeline', t]] as const) {
                const input = root.querySelector<HTMLInputElement>(`[data-${name}]`);
                if (!input) continue;
                input.value = String(next);
                input.dispatchEvent(new Event('input', { bubbles: true }));
              }
            },
            [value, t],
          );
          await expect(demo(page)).toHaveAttribute('data-t', String(t));
          const shot = (await stage.screenshot()).toString('base64');
          await page.evaluate(async (shot) => {
            const image = new Image();
            image.src = `data:image/png;base64,${shot}`;
            await image.decode();
            const canvas = document.createElement('canvas');
            canvas.width = image.width;
            canvas.height = image.height;
            const context = canvas.getContext('2d', { willReadFrequently: true })!;
            context.drawImage(image, 0, 0);
            const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
            const linear = (channel: number) => {
              const c = channel / 255;
              return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
            };
            const range = ((window as any).range ??= {
              min: new Float32Array(data.length / 4).fill(2),
              max: new Float32Array(data.length / 4).fill(-1),
            });
            if (range.min.length !== data.length / 4) throw new Error('The stage changed size');
            for (let i = 0; i < range.min.length; i++) {
              const l =
                0.2126 * linear(data[i * 4]) + 0.7152 * linear(data[i * 4 + 1]) + 0.0722 * linear(data[i * 4 + 2]);
              range.min[i] = Math.min(range.min[i], l);
              range.max[i] = Math.max(range.max[i], l);
            }
          }, shot);
        }
      }

      const area = await page.evaluate(() => {
        const { min, max } = (window as any).range as { min: Float32Array; max: Float32Array };
        return min.reduce((sum, low, i) => sum + (low < 0.8 && max[i] - low >= 0.1 ? 1 : 0), 0);
      });
      console.log(`flash area ${url}: ${area} px² (limit ${FLASH_AREA_LIMIT})`);
      // A count of 0 would mean that nothing was measured.
      expect(area).toBeGreaterThan(0);
      expect(area).toBeLessThan(FLASH_AREA_LIMIT);
    });
  });
}

test('quick dragging never blanks the change demo', async ({ page }) => {
  await open(page, '/they-didnt-notice-the-change');
  const seen = await slider(page, 'Blank before the new screen').evaluate((input: HTMLInputElement) => {
    const root = input.closest<HTMLElement>('[data-demo]')!;
    return Array.from({ length: 20 }, (_, i) => {
      input.value = String(i % 3);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const stage = root.querySelector('[data-stage]')!.textContent!;
      return { t: root.dataset.t, changed: stage.includes('3 pm') };
    });
  });
  expect(seen).toEqual(Array(20).fill({ t: '5000', changed: true }));
});

test('the preset slider stays put while its value name changes', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, '/they-accept-whats-preset');
  const input = slider(page, 'Preset answer');
  const tops = await input.evaluate((el: HTMLInputElement) =>
    ['0', '1', '2'].map((value) => {
      el.value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return el.getBoundingClientRect().top + window.scrollY;
    }),
  );
  expect(new Set(tops).size).toBe(1);
});

test('quick dragging never hides the changed line in the warning demo', async ({ page }) => {
  await open(page, '/they-click-through-the-warning');
  const seen = await slider(page, 'Same-looking dialogs before this one').evaluate((input: HTMLInputElement) => {
    const root = input.closest<HTMLElement>('[data-demo]')!;
    return Array.from({ length: 20 }, (_, i) => {
      input.value = String(i % 3);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      const stage = root.querySelector('[data-stage]')!.textContent!;
      return { t: root.dataset.t, changed: stage.includes('Repair needed: Yes') };
    });
  });
  expect(seen).toEqual(Array(20).fill({ t: '5000', changed: true }));
});

for (const [url, name] of [
  ['/they-click-through-the-warning', 'Same-looking dialogs before this one'],
  ['/it-isnt-clear-whats-tappable', 'Edge around the control'],
]) {
  for (const width of [360, 1200]) {
    test(`the slider stays put at ${width} px: ${url}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 740 });
      await open(page, url);
      const tops = await slider(page, name).evaluate((el: HTMLInputElement) =>
        ['0', '1', '2'].map((value) => {
          el.value = value;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          return el.getBoundingClientRect().top + window.scrollY;
        }),
      );
      expect(new Set(tops).size).toBe(1);
    });
  }
}
