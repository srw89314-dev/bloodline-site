import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
const admin = await readFile(new URL('../public/admin.html', import.meta.url), 'utf8');
const track = await readFile(new URL('../netlify/functions/track.mjs', import.meta.url), 'utf8');
const feedback = await readFile(new URL('../netlify/functions/feedback.mjs', import.meta.url), 'utf8');
const identify = await readFile(new URL('../netlify/functions/identify.mjs', import.meta.url), 'utf8');

const inlineScripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1].trim())
  .filter(Boolean);
assert.ok(inlineScripts.length, 'game must contain an inline script');
inlineScripts.forEach((source) => new Function(source));

assert.match(html, /function isEraEligible\(/, 'shared era eligibility guard must exist');
assert.match(html, /filter\(ev => isEraEligible\(ev, eraIndex\)\)/, 'world events must use the era guard');
assert.match(html, /filter\(inEra\)/, 'stories must pass through the era guard');
assert.match(html, /Sell hand pies at the town social/, 'Wild West lemonade replacement must remain period-appropriate');
assert.match(html, /trackMilestone\('first_life_completed'\)/, 'first completed life must be measured');
assert.match(html, /trackMilestone\('second_generation_started'\)/, 'second generation must be measured');
assert.match(html, /type: isPulse \? 'pulse'/, 'post-life feedback must submit as a pulse');
assert.match(html, /familyReputation/, 'heirs must receive a visible family legacy');
assert.match(track, /'second_generation_started'/, 'backend must accept retention milestones');
assert.match(feedback, /'pulse'/, 'backend must accept structured pulse feedback');
assert.match(feedback, /dryRun === true/, 'preview feedback must support a non-writing validation path');
assert.match(html, /dryRun: DEV_MODE/, 'dev-mode feedback must request the non-writing path');
assert.match(feedback, /playerId\.length > 128/, 'feedback IDs must be bounded');
assert.match(track, /playerId\.length > 128/, 'tracking IDs must be bounded');
assert.match(identify, /milestonesSeen: \[\]/, 'new identities must initialize milestone state');
assert.match(admin, /Player progression/, 'admin dashboard must expose the progression funnel');

assert.match(html, /Prototype v0\.9\.1/, 'footer must show the current version');
assert.match(html, /Enjoying Bloodline\?/, 'first-death itch rating prompt must exist');
assert.match(html, /bloodline_itch_rating/, 'rating prompt must persist in localStorage');
assert.match(html, /function itchRatingPromptKind\(/, 'rating prompt must be gated');
assert.match(html, /wilmoticus\.itch\.io\/bloodline/, 'shared text must include the itch link');
assert.match(html, /function generateBloodlineSummary\(/, 'bloodline share summary must exist');
assert.match(html, /function generateFamilyTreeCanvas\(/, 'family tree image must exist');
assert.match(html, /id="tree-copy-share-btn"/, 'family tree must offer copy text');
assert.match(html, /id="tree-share-x-link"/, 'family tree must offer an X share link');
assert.match(html, /target="_blank"/, 'external links must open a new tab for the itch iframe');
assert.doesNotMatch(html, /Laundromat Attendant/, 'twenties jobs must not include a laundromat');
assert.match(html, /Laundry Worker/, 'twenties laundry work must use a period job title');
assert.match(html, /savings bonds tucked in a drawer, forgotten for decades\.", e:\{money:40, happiness:4\}, minEraIndex:2/, 'savings bonds must wait until they existed');
assert.match(html, /Join the town games/, 'wild west kids must not join a modern sports team');
assert.match(html, /Take on extra paying work/, 'side hustle wording must be overridden before the modern era');
assert.match(html, /kept after lessons by the schoolmaster/, 'wild west school discipline must not use a principal');
assert.match(html, /twenties: \['Novice','Sparring Partner'/, 'twenties martial arts must read as boxing');

console.log('Bloodline checks passed: syntax, era guard, legacy handoff, feedback, retention funnel, share, and itch rating.');
