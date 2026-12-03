/* Content integrity audit — run with: npx tsx scripts/validate.ts */
import { COURSES, ALL_LESSONS } from '../data/courses';
import { SPANISH_ALPHABET, VOWELS, SPECIAL_SOUND_LESSONS } from '../data/alphabet';
import { VOCABULARY } from '../data/vocabulary';
import { QUIZZES, buildQuizQuestions } from '../lib/quiz';
import { buildPracticePool, type PracticeMode } from '../lib/practice';
import { normalizeSpanish } from '../lib/utils';

let failures = 0;
const err = (msg: string) => { console.error('  ✗', msg); failures++; };
const ok = (msg: string) => console.log('  ✓', msg);

console.log('— Lessons & activities —');
const seenIds = new Set<string>();
for (const { lesson } of ALL_LESSONS) {
  if (seenIds.has(lesson.id)) err(`duplicate lesson id: ${lesson.id}`);
  seenIds.add(lesson.id);
  if (lesson.activities.length < 4) err(`${lesson.id}: only ${lesson.activities.length} activities`);
  lesson.activities.forEach((a, i) => {
    const at = `${lesson.id}[${i}] ${a.type}`;
    switch (a.type) {
      case 'multiple-choice':
        if (a.answerIndex < 0 || a.answerIndex >= a.options.length) err(`${at}: answerIndex out of range`);
        if (new Set(a.options).size !== a.options.length) err(`${at}: duplicate options`);
        break;
      case 'true-false': break;
      case 'fill-blank':
        if (!a.sentence.includes('_____')) err(`${at}: sentence missing blank marker`);
        if (!a.options.includes(a.answer)) err(`${at}: answer "${a.answer}" not among options`);
        if (new Set(a.options).size !== a.options.length) err(`${at}: duplicate options`);
        break;
      case 'translate':
      case 'type-answer':
        if (!a.answer.trim()) err(`${at}: empty answer`);
        break;
      case 'match': {
        if (a.pairs.length < 3) err(`${at}: fewer than 3 pairs`);
        const es = a.pairs.map(p => p.es), en = a.pairs.map(p => p.en);
        if (new Set(es).size !== es.length || new Set(en).size !== en.length) err(`${at}: duplicate pair sides`);
        break;
      }
      case 'scramble': {
        const words = a.words.join(' ').split(/\s+/).map(normalizeSpanish).sort();
        const answer = a.answer.split(/\s+/).map(normalizeSpanish).sort();
        if (JSON.stringify(words) !== JSON.stringify(answer)) err(`${at}: scramble words don't match answer (${a.answer})`);
        break;
      }
      case 'listen':
        if (a.answerIndex < 0 || a.answerIndex >= a.options.length) err(`${at}: answerIndex out of range`);
        if (!a.text.trim()) err(`${at}: empty listen text`);
        break;
      case 'flashcard':
        if (a.cards.length < 3) err(`${at}: fewer than 3 cards`);
        break;
      default:
        err(`${at}: unhandled activity type`);
    }
  });
}
ok(`${ALL_LESSONS.length} lessons / ${ALL_LESSONS.reduce((n, x) => n + x.lesson.activities.length, 0)} activities audited`);

console.log('— Alphabet —');
if (SPANISH_ALPHABET.length !== 27) err(`alphabet has ${SPANISH_ALPHABET.length} letters, expected 27`);
else ok('27 letters present');
for (const l of SPANISH_ALPHABET) {
  for (const field of ['letter', 'lower', 'name', 'pronGuide', 'example', 'exampleEn', 'practice', 'practiceAnswer'] as const) {
    if (!l[field] || !String(l[field]).trim()) err(`letter ${l.letter}: missing ${field}`);
  }
}
if (VOWELS.length !== 5) err('expected 5 vowels');
if (SPECIAL_SOUND_LESSONS.length < 8) err('missing special sound lessons');
ok(`${SPECIAL_SOUND_LESSONS.length} special-sound lessons`);

console.log('— Vocabulary —');
if (VOCABULARY.length < 100) err(`only ${VOCABULARY.length} vocab entries`);
const vids = new Set(VOCABULARY.map(v => v.id));
if (vids.size !== VOCABULARY.length) err('duplicate vocab ids');
for (const w of VOCABULARY) {
  for (const field of ['es', 'en', 'pos', 'pron', 'example', 'exampleEn', 'category'] as const) {
    if (!w[field] || !String(w[field]).trim()) err(`vocab ${w.id}: missing ${field}`);
  }
}
ok(`${VOCABULARY.length} dictionary entries`);

console.log('— Quizzes —');
for (const quiz of QUIZZES) {
  const qs = buildQuizQuestions(quiz.id);
  if (qs.length < 5) err(`${quiz.id}: only ${qs.length} questions generated`);
  for (const q of qs) {
    if (q.answerIndex < 0 || q.answerIndex >= q.options.length) err(`${quiz.id}: bad answerIndex in "${q.prompt.slice(0, 40)}"`);
  }
}
ok(`${QUIZZES.length} quizzes generate valid questions`);

console.log('— Practice pools —');
const modes: PracticeMode[] = ['alphabet', 'vocabulary', 'grammar', 'translation', 'listening', 'sentence', 'mixed'];
for (const mode of modes) {
  for (const diff of ['beginner', 'intermediate', 'advanced'] as const) {
    const pool = buildPracticePool(mode, diff);
    if (pool.length === 0) err(`${mode}/${diff}: empty pool`);
    for (const q of pool) {
      if (q.kind === 'choice' && (q.answerIndex === undefined || q.answerIndex < 0 || q.answerIndex >= (q.options?.length ?? 0))) err(`${mode}: bad choice question`);
      if (q.kind === 'type' && !q.answer) err(`${mode}: type question without answer`);
    }
    console.log(`  · ${mode}/${diff}: ${pool.length} questions`);
  }
}

console.log('');
if (failures > 0) { console.error(`FAIL: ${failures} problem(s) found`); process.exit(1); }
console.log('ALL CONTENT CHECKS PASSED');
