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

assert.match(html, /Prototype v0\.10\.0/, 'footer must show the current version');
assert.doesNotMatch(html, /\bprompt\s*\(/, 'native prompt() dialogs must be gone');
assert.doesNotMatch(html, /\balert\s*\(/, 'native alert() dialogs must be gone');
assert.doesNotMatch(html, /\bconfirm\s*\(/, 'native confirm() dialogs must be gone');
assert.match(html, /function openChoiceModal\(/, 'in-game choice modal must exist');
assert.match(html, /function offerAdultJob\(/, 'adulthood must offer a job choice');
assert.match(html, /function obituaryModel\(/, 'obituary model must exist');
assert.match(html, /function generateObituaryCanvas\(/, 'obituary image export must exist');
assert.match(html, /id="download-obit-btn"/, 'death screen must offer a front-page download');
assert.match(html, /id="obituary"/, 'death screen must render the obituary');
assert.match(html, /special:'try_child'/, 'players must be able to try for a child');
assert.match(html, /special:'meet_someone'/, 'players must be able to meet someone');
assert.match(html, /function heirCandidates\(/, 'heirs must come from the real family');
assert.match(html, /function migrateCharacter\(/, 'old saves must be migrated');
assert.match(html, /You die without children of your own/, 'a childless death must be explained');
assert.doesNotMatch(html, /Two children carry on the/, 'death must not invent two children');
assert.match(html, /Time on the quilt/, '1870s babies must not be assigned tummy time');
assert.match(html, /Watch the ribbon toy/, '1870s babies must not watch a crib mobile');
assert.match(html, /postwar:\{ label:'Take boxing lessons'/, '1950s martial arts must read as boxing');
assert.match(html, /cereal aisle that the whole store will remember\.", e:\{happiness:-4\}, minEraIndex:3/, 'cereal aisle must wait until the modern era');
assert.match(html, /obituaryHeadline\(c\)/, 'text sharing must include the obituary headline');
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
