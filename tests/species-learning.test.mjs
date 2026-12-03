import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';

const { species } = await import('../node_modules/.tmp/taxonomy-test/data/species.js');
const illustrated = new Set([
  'giant-panda', 'emperor-penguin', 'monarch-butterfly', 'common-octopus', 'woolly-mammoth',
  'chinese-pangolin', 'red-crowned-crane', 'green-sea-turtle', 'axolotl', 'whale-shark',
  'moon-jelly', 'chinese-horseshoe-crab', 'giant-clam', 'dodo', 'tyrannosaurus-rex',
  'platypus', 'short-beaked-echidna', 'chinese-giant-salamander', 'leatherback-turtle', 'arapaima',
  'blue-whale', 'common-starfish', 'japanese-rhinoceros-beetle', 'crested-ibis', 'great-auk',
  'tiger', 'asian-elephant', 'white-rhinoceros', 'brown-throated-sloth', 'komodo-dragon',
  'gharial', 'marine-iguana', 'goliath-frog', 'dugong', 'sea-otter', 'atlantic-bluefin-tuna', 'coelacanth',
  'seven-spotted-ladybird', 'domestic-silkworm', 'chambered-nautilus', 'coconut-crab',
  'snowy-owl', 'kakapo', 'passenger-pigeon', 'triceratops-horridus',
  'eurasian-beaver', 'plateau-pika', 'golden-snub-nosed-monkey', 'red-kangaroo', 'polar-bear',
  'tuatara', 'nile-crocodile', 'reticulated-python', 'golden-poison-frog', 'african-clawed-frog',
  'belchers-lancelet', 'chinese-sturgeon', 'great-white-shark', 'sea-lamprey', 'yangtze-finless-porpoise',
  'chinese-mantis', 'emperor-dragonfly', 'goliath-birdeater', 'giant-gippsland-earthworm', 'japanese-sea-cucumber',
  'arctic-tern', 'peregrine-falcon', 'hoatzin', 'thylacine', 'archaeopteryx-lithographica',
  'tibetan-antelope', 'western-gorilla', 'african-savanna-elephant', 'chinese-rufous-horseshoe-bat', 'staghorn-coral',
  'meerkat', 'aardvark', 'ring-tailed-lemur', 'koala', 'capybara',
  'green-iguana', 'veiled-chameleon', 'american-alligator', 'red-eyed-tree-frog', 'tokay-gecko',
  'ocellaris-clownfish', 'ocean-sunfish', 'humpback-whale', 'atlantic-salmon', 'basking-shark',
  'peacock-mantis-shrimp', 'eastern-honey-bee', 'heike-firefly', 'orange-oakleaf', 'american-lobster',
  'shoebill', 'wandering-albatross', 'superb-lyrebird', 'atlantic-puffin', 'common-kingfisher',
  'stegosaurus-stenops', 'ankylosaurus-magniventris', 'smilodon-fatalis', 'woolly-rhinoceros', 'stellers-sea-cow',
  'american-bison', 'moose', 'red-fox', 'common-wombat', 'plains-zebra',
  'central-bearded-dragon', 'common-snapping-turtle', 'alligator-snapping-turtle', 'strawberry-poison-frog', 'oriental-fire-bellied-toad',
  'giant-manta-ray', 'narwhal', 'common-cuttlefish', 'giant-pacific-octopus', 'zebra-shark',
  'two-spotted-cricket', 'atlas-moth', 'luna-moth', 'atlantic-horseshoe-crab', 'japanese-spider-crab',
  'mandarin-duck', 'barn-swallow', 'southern-cassowary', 'north-island-brown-kiwi', 'zebra-finch',
  'carolina-parakeet', 'huia', 'spinosaurus-aegyptiacus', 'mosasaurus-hoffmannii', 'megatherium-americanum',
  'brown-bear', 'hippopotamus', 'quokka', 'okapi', 'bornean-orangutan',
  'eurasian-lynx', 'maned-wolf', 'binturong', 'tasmanian-devil',
  'aldabra-giant-tortoise', 'fire-salamander', 'leopard-gecko', 'whites-tree-frog', 'saltwater-crocodile',
  'pancake-tortoise', 'fleischmanns-glass-frog', 'satanic-leaf-tailed-gecko', 'ringed-caecilian',
  'leafy-seadragon', 'yellow-seahorse', 'sperm-whale', 'blue-shark', 'red-lionfish',
  'common-thresher-shark', 'sharksucker', 'bargibants-pygmy-seahorse', 'frilled-shark',
  'atlantic-blue-sea-slug', 'portuguese-man-of-war', 'vampire-squid', 'european-stag-beetle', 'hercules-beetle',
  'great-scallop', 'leopard-slug', 'bigfin-reef-squid', 'peacock-spider',
  'golden-eagle', 'greater-flamingo', 'scarlet-macaw', 'eurasian-magpie', 'eurasian-hoopoe',
  'king-penguin', 'secretary-bird', 'great-white-pelican', 'kea',
  'rodrigues-solitaire', 'giant-deer', 'north-island-giant-moa', 'haasts-eagle', 'laughing-owl',
  'dilophosaurus-wetherilli', 'pteranodon-longiceps', 'dunkleosteus-terrelli', 'deinosuchus-riograndensis',
  'reticulated-giraffe', 'star-nosed-mole', 'common-bottlenose-dolphin', 'giant-golden-orb-weaver',
  'eurasian-otter', 'lion', 'naked-mole-rat', 'fennec-fox',
  'arctic-fox', 'jaguar', 'mandrill', 'numbat',
  'thorny-devil', 'chinese-tree-frog', 'green-tree-python', 'sulcata-tortoise',
  'ball-python', 'crested-gecko', 'green-anole', 'common-coqui',
  'australian-lungfish', 'rainbow-trout', 'giant-frogfish', 'longhorn-cowfish',
  'goblin-shark', 'south-american-lungfish', 'blackfin-icefish', 'harbor-seal',
  'bowed-fiddler-crab', 'common-brittle-star', 'rosy-feather-star', 'chinese-mitten-crab',
  'asian-weaver-ant', 'common-antlion', 'regal-jumping-spider', 'yeti-crab',
  'green-peafowl', 'great-hornbill', 'little-blue-penguin', 'white-stork',
  'african-grey-parrot', 'blue-and-yellow-macaw', 'laughing-kookaburra', 'bald-eagle',
  'caribbean-monk-seal', 'bluebuck', 'elephant-bird', 'velociraptor-mongoliensis',
  'otodus-megalodon', 'glyptodon-reticulatus', 'tiktaalik-roseae', 'anomalocaris-canadensis',
  'california-sea-lion', 'crown-of-thorns-starfish',
]);
const selected = [...illustrated, 'snow-leopard'];
const keys = ['identity', 'body', 'habitat', 'foraging', 'dailyLife', 'growth', 'ecology', 'survival'];
const get = (slug) => species.find((item) => item.slug === slug);

test('selected animals have sourced learning chapters, inline images and hash-bound teaching diagrams', async () => {
  assert.deepEqual(species.filter((s) => s.learning).map((s) => s.slug).sort(), [...selected].sort());
  const diagramHashes = new Set();
  for (const slug of selected) {
    const item = get(slug), learning = item.learning;
    assert.deepEqual(learning.sections.map((s) => s.key), keys, slug);
    assert.ok(learning.introduction.trim(), slug);
    const urls = new Set(item.sources.map((source) => source.url));
    assert.equal(urls.size, item.sources.length, `${slug}: duplicate source`);
    for (const section of learning.sections) {
      assert.ok(section.paragraphs.length || section.bodyParts?.length, `${slug}/${section.key}`);
      assert.ok(section.sources.length, `${slug}/${section.key}: missing evidence`);
      for (const url of section.sources) assert.ok(urls.has(url), `${slug}: missing source ${url}`);
    }
    const publishedImages = new Set([item.media.image, ...item.media.gallery.map((m) => m.image)]);
    const diagrams = learning.illustrations ?? [];
    const approvedImages = new Set([...publishedImages, ...diagrams.map((image) => image.image)]);
    assert.equal(diagrams.length, illustrated.has(slug) ? 1 : 0, `${slug}: accepted teaching diagram count`);
    assert.ok(learning.sections.filter((section) => section.images?.length).length >= 3, `${slug}: illustrations belong in the prose`);
    for (const section of learning.sections) {
      for (const image of section.images ?? []) assert.ok(approvedImages.has(image), `${slug}/${section.key}: ${image}`);
    }
    for (const diagram of diagrams) {
      assert.match(diagram.image, new RegExp(`^\\./images/learning/${slug}/[a-z0-9-]+\\.webp$`));
      assert.ok(!publishedImages.has(diagram.image), `${slug}: separate diagram and species gallery`);
      assert.match(diagram.credit, /AI/, `${slug}: diagram credit`);
      assert.ok(diagram.title.trim() && diagram.caption.trim() && diagram.alt.trim(), `${slug}: diagram text`);
      const placements = learning.sections.flatMap((section) => section.images ?? []).filter((image) => image === diagram.image);
      assert.equal(placements.length, 1, `${slug}: diagram appears in one chapter`);
      const path = new URL(`../public/${diagram.image.slice(2)}`, import.meta.url);
      const file = await readFile(path);
      const record = JSON.parse(await readFile(new URL(`../src/assets/source/learning/${slug}/acceptance.json`, import.meta.url), 'utf8'));
      assert.equal(record.runtime.image, diagram.image, `${slug}: acceptance image path`);
      assert.equal(record.runtime.bytes, file.byteLength, `${slug}: accepted WebP byte count`);
      const sha256 = createHash('sha256').update(file).digest('hex');
      assert.equal(record.runtime.sha256, sha256, `${slug}: accepted WebP hash`);
      assert.ok(!diagramHashes.has(sha256), `${slug}: diagram duplicates another animal's image`);
      diagramHashes.add(sha256);
      const [format, width, height] = execFileSync('magick', ['identify', '-format', '%m %w %h', fileURLToPath(path)], { encoding: 'utf8' }).trim().split(' ');
      assert.deepEqual([format, Number(width), Number(height)], ['WEBP', record.runtime.width, record.runtime.height], `${slug}: decoded WebP dimensions`);
    }
    assert.ok(learning.observation.prompt.trim() && learning.observation.note.trim(), `${slug}: observation prompt and image note`);
    assert.ok(learning.observation.questions.length && learning.observation.images.length, `${slug}: observation activity`);
    for (const image of learning.observation.images) {
      assert.ok(publishedImages.has(image), image);
      await readFile(new URL(`../public/${image.slice(2)}`, import.meta.url));
    }
    for (const q of learning.observation.questions) assert.ok(q.question.trim() && q.answer.trim());
    assert.doesNotMatch(JSON.stringify(learning), /本轮|本稿|编辑稿|本样板|\[[PEMOW]\d+\]/);
  }
});

test('learning preserves assessment scope, extinction evidence, uncertainty and insect life stages', () => {
  const text = (slug, key) => JSON.stringify(get(slug).learning.sections.find((s) => s.key === key));
  for (const slug of ['common-coqui', 'longhorn-cowfish', 'goblin-shark']) {
    assert.equal(get(slug).conservation.code, 'LC', slug);
    assert.match(text(slug, 'survival'), /无危/, slug);
  }
  assert.match(text('monarch-butterfly', 'survival'), /2021.*无危.*2023.*易危/);
  assert.match(text('common-octopus', 'survival'), /2016.*2018.*物种范围/);
  assert.match(text('monarch-butterfly', 'growth'), /卵、幼虫、蛹、成虫/);
  assert.match(text('monarch-butterfly', 'growth'), /不是.*茧/);
  assert.match(text('woolly-mammoth', 'dailyLife'), /不足以/);
  assert.match(text('woolly-mammoth', 'growth'), /乳汁残留/);
  assert.equal(get('woolly-mammoth').conservation.system, 'Historical and fossil evidence');
  assert.equal(get('woolly-mammoth').conservation.assessedYear, undefined);
  assert.equal(get('woolly-mammoth').distribution.center, undefined);
  assert.equal(get('emperor-penguin').conservation.code, 'EN');
  assert.equal(get('snow-leopard').conservation.code, 'VU');
  assert.equal(get('snow-leopard').conservation.assessedYear, 2016);
  assert.match(text('snow-leopard', 'survival'), /易危.*2016.*2017/);
  assert.match(text('snow-leopard', 'growth'), /十八至二十二/);
  assert.equal(get('dodo').conservation.assessedYear, 2016);
  const dodoSurvival = get('dodo').learning.sections.find((section) => section.key === 'survival');
  assert.ok(dodoSurvival.paragraphs.some((paragraph) => paragraph.includes('1662') && paragraph.includes('目击')));
  assert.ok(dodoSurvival.paragraphs.some((paragraph) => paragraph.includes('2016') && paragraph.includes('全球评估')));
});

async function mount(context, initialSlug) {
  const dom = new JSDOM('<div id="root"></div>', { url: 'https://atlas.test/nested/', pretendToBeVisual: true });
  const names = ['window', 'document', 'IS_REACT_ACT_ENVIRONMENT'];
  const saved = names.map((key) => Object.getOwnPropertyDescriptor(globalThis, key));
  Object.assign(globalThis, { window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true });
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.ResizeObserver = class { observe() {} disconnect() {} };
  const scrolled = [];
  window.HTMLElement.prototype.scrollIntoView = function (options) { scrolled.push([this.id, options]); };
  const frames = new Map(); let next = 0;
  window.requestAnimationFrame = (callback) => { frames.set(++next, callback); return next; };
  window.cancelAnimationFrame = (id) => frames.delete(id);
  const server = await createServer({ server: { middlewareMode: true, watch: null, hmr: false }, appType: 'custom' });
  const root = createRoot(document.getElementById('root'));
  context.after(async () => {
    await act(() => root.unmount()); await server.close(); dom.window.close();
    names.forEach((key, i) => saved[i] ? Object.defineProperty(globalThis, key, saved[i]) : delete globalThis[key]);
  });
  const { SpeciesDetail } = await server.ssrLoadModule('/src/App.tsx');
  let closed = 0;
  const render = async (slug) => act(async () => {
    root.render(createElement(SpeciesDetail, { item: get(slug), index: 0, saved: false, onClose() { closed++; }, onToggleSaved() {} }));
    await server.ssrLoadModule('/src/components/SpeciesLearningReader.tsx');
  });
  await render(initialSlug);
  return { dom, render, scrolled, closed: () => closed, flushFrames: () => act(() => { for (const callback of frames.values()) callback(); frames.clear(); }) };
}

test('children can navigate chapters, reveal answers and follow scoped source links while originals stay available', async (context) => {
  const { scrolled, render } = await mount(context, 'monarch-butterfly');
  assert.equal(document.querySelectorAll('.learning-reader__chapter').length, 9);
  const survival = document.getElementById('learning-monarch-butterfly-survival');
  const toc = [...document.querySelectorAll('.learning-reader__toc button')];
  await act(() => toc[7].click());
  assert.equal(document.activeElement, survival);
  assert.deepEqual(scrolled.at(-1), [survival.id, { block: 'start', behavior: 'instant' }]);
  const question = document.querySelector('.learning-reader__question');
  assert.equal(question.open, false);
  await act(() => question.querySelector('summary').click());
  assert.equal(question.open, true);
  assert.match(question.textContent, /乳草/);
  assert.equal(document.querySelector('.learning-background').open, false);
  assert.ok([...document.querySelectorAll('.learning-background h4')].some((e) => e.textContent.includes('命名')));
  const section = survival.closest('section');
  assert.ok(section.querySelector(`a[href="${get('monarch-butterfly').learning.sections[7].sources[2]}"]`));
  assert.equal(document.querySelectorAll('.learning-reader__observation-images .learning-reader__image').length, 2);
  assert.match(document.getElementById('learning-monarch-butterfly-growth').closest('section').querySelector('img.atlas-image__photo').getAttribute('src'), /life-cycle.webp$/);
  assert.doesNotMatch(document.querySelector('.detail-hero__status').textContent, /LC|无危/);
  await render('woolly-mammoth');
  assert.match(document.querySelector('.detail-hero__status').textContent, /灭绝/);
  assert.equal(document.querySelector('.learning-reader__question').open, false, 'new animal starts with answers closed');
  assert.match(document.querySelector('.learning-reader__image-note').textContent, /复原/);
  await render('snow-leopard');
  assert.equal(document.querySelectorAll('.learning-reader__chapter').length, 9);
  assert.equal(document.querySelectorAll('.learning-reader__parts dt').length, 4);
  assert.match(document.getElementById('learning-snow-leopard-body').closest('section').querySelector('img.atlas-image__photo').getAttribute('src'), /02-rocky-ridge-traverse.webp$/);
  assert.equal(document.querySelector('.detail-hero__status .status-badge'), null);
  assert.match(document.getElementById('learning-snow-leopard-survival').closest('section').textContent, /易危/);
  assert.match(document.querySelector('.learning-reader__image-note').textContent, /AI 生成/);
  await render('dodo');
  assert.equal(document.querySelectorAll('.learning-reader__chapter').length, 9);
  assert.match(document.querySelector('.detail-hero__status').textContent, /灭绝/);
  assert.match(document.querySelector('.learning-reader__image-note').textContent, /复原/);
});

test('observation zoom uses the existing viewer and Escape restores focus before closing the profile', async (context) => {
  const state = await mount(context, 'giant-panda');
  for (const [selector, expected] of [
    ['.learning-reader__image[data-frame-kind="learning"]', /paw-and-molar.webp$/],
    ['.learning-reader__observation-images .learning-reader__image', /02-bamboo-feeding.webp$/],
  ]) {
    const trigger = document.querySelector(selector);
    assert.ok(trigger);
    await act(() => trigger.click());
    assert.match(document.querySelector('.image-viewer__stage .atlas-image__photo').getAttribute('src'), expected);
    assert.equal(document.querySelector('.detail-panel').getAttribute('aria-modal'), 'false');
    await act(() => document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
    await state.flushFrames();
    assert.equal(document.querySelector('.image-viewer'), null);
    assert.equal(document.activeElement, trigger);
    assert.equal(state.closed(), 0);
  }
  await act(() => document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
  assert.equal(state.closed(), 1);
});

test('animals without learning content retain the original detail, stats, stories and gallery', async (context) => {
  await mount(context, 'red-panda');
  assert.equal(document.querySelector('.learning-reader'), null);
  assert.equal(document.querySelector('.learning-background'), null);
  assert.equal(document.querySelector('.detail-lead__copy').textContent, get('red-panda').description);
  assert.equal(document.querySelectorAll('.detail-story__grid article').length, get('red-panda').storySections.length);
  assert.equal(document.querySelectorAll('.detail-gallery__image').length, get('red-panda').media.gallery.length);
  assert.match(document.querySelector('.detail-hero__status').textContent, /EN|濒危/);
});
