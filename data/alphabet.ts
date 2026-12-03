// LetraGo alphabet content — kept separate from UI so lessons can be extended easily.

export interface LetterEntry {
  letter: string;
  lower: string;
  name: string;            // Spanish letter name, e.g. "eñe"
  pronGuide: string;       // simple-English pronunciation guide
  example: string;         // example Spanish word
  exampleEn: string;       // English translation
  examplePhonetic: string; // simple-English phonetic hint
  practice: string;        // practice question
  practiceAnswer: string;  // expected answer to practice question (word that starts with the letter)
  tip?: string;            // special pronunciation note
}

export const SPANISH_ALPHABET: LetterEntry[] = [
  { letter: 'A', lower: 'a', name: 'a', pronGuide: 'Rhymes with "ah" (as in "father")', example: 'amigo', exampleEn: 'friend', examplePhonetic: 'ah-MEE-goh', practice: 'Which word means "friend" and starts with A?', practiceAnswer: 'amigo' },
  { letter: 'B', lower: 'b', name: 'be', pronGuide: 'Like English "b", but softer between vowels', example: 'bolígrafo', exampleEn: 'pen', examplePhonetic: 'boh-LEE-grah-foh', practice: 'What does "bolígrafo" mean?', practiceAnswer: 'pen' },
  { letter: 'C', lower: 'c', name: 'ce', pronGuide: 'Before "e" or "i": like English "th" in Spain, "s" in Latin America. Everywhere else: "k"', example: 'casa', exampleEn: 'house', examplePhonetic: 'KAH-sah', practice: 'What does "casa" mean?', practiceAnswer: 'house', tip: 'Ca/Co/Cu = "k" sound. Ce/Ci = soft "th"/"s" sound.' },
  { letter: 'D', lower: 'd', name: 'de', pronGuide: 'Like English "d", softer between vowels — tongue touches teeth, not roof of mouth', example: 'dedo', exampleEn: 'finger', examplePhonetic: 'DEH-doh', practice: 'What does "dedo" mean?', practiceAnswer: 'finger' },
  { letter: 'E', lower: 'e', name: 'e', pronGuide: 'Like "eh" (as in "met") — always short and pure', example: 'escuela', exampleEn: 'school', examplePhonetic: 'es-KWEH-lah', practice: 'What does "escuela" mean?', practiceAnswer: 'school' },
  { letter: 'F', lower: 'f', name: 'efe', pronGuide: 'Like English "f"', example: 'familia', exampleEn: 'family', examplePhonetic: 'fah-MEE-lyah', practice: 'What does "familia" mean?', practiceAnswer: 'family' },
  { letter: 'G', lower: 'g', name: 'ge', pronGuide: 'Before "a/o/u": hard "g" (go). Before "e/i": raspy "h" (like in "loch")', example: 'gato', exampleEn: 'cat', examplePhonetic: 'GAH-toh', practice: 'What does "gato" mean?', practiceAnswer: 'cat', tip: 'Ga/Go/Gu = "g". Ge/Gi = strong "h" sound.' },
  { letter: 'H', lower: 'h', name: 'hache', pronGuide: 'Silent! Never pronounced in Spanish', example: 'hola', exampleEn: 'hello', examplePhonetic: 'OH-lah', practice: 'How do you say "hello" in Spanish?', practiceAnswer: 'hola', tip: 'The H is always silent — "hola" sounds like "OH-lah".' },
  { letter: 'I', lower: 'i', name: 'i', pronGuide: 'Like "ee" (as in "machine")', example: 'isla', exampleEn: 'island', examplePhonetic: 'EES-lah', practice: 'What does "isla" mean?', practiceAnswer: 'island' },
  { letter: 'J', lower: 'j', name: 'jota', pronGuide: 'A strong, breathy "h" (like "loch" in Scottish)', example: 'jugar', exampleEn: 'to play', examplePhonetic: 'hoo-GAR', practice: 'What does "jugar" mean?', practiceAnswer: 'to play', tip: 'The J is never a "dj" sound — always a throaty "h".' },
  { letter: 'K', lower: 'k', name: 'ka', pronGuide: 'Like English "k" — rare, mostly in loanwords', example: 'kilo', exampleEn: 'kilo', examplePhonetic: 'KEE-loh', practice: 'What does "kilo" mean?', practiceAnswer: 'kilo' },
  { letter: 'L', lower: 'l', name: 'ele', pronGuide: 'Like English "l"', example: 'luna', exampleEn: 'moon', examplePhonetic: 'LOO-nah', practice: 'What does "luna" mean?', practiceAnswer: 'moon' },
  { letter: 'M', lower: 'm', name: 'eme', pronGuide: 'Like English "m"', example: 'manzana', exampleEn: 'apple', examplePhonetic: 'mahn-SAH-nah', practice: 'What does "manzana" mean?', practiceAnswer: 'apple' },
  { letter: 'N', lower: 'n', name: 'ene', pronGuide: 'Like English "n"', example: 'noche', exampleEn: 'night', examplePhonetic: 'NOH-cheh', practice: 'What does "noche" mean?', practiceAnswer: 'night' },
  { letter: 'Ñ', lower: 'ñ', name: 'eñe', pronGuide: 'Like "ny" in "canyon" or "piñata"', example: 'niño', exampleEn: 'boy / child', examplePhonetic: 'NEE-nyoh', practice: 'What does "niño" mean?', practiceAnswer: 'boy', tip: 'Ñ is its own letter — "niño" is ny-sound, not n-sound.' },
  { letter: 'O', lower: 'o', name: 'o', pronGuide: 'Like "oh" (as in "more") — pure and round', example: 'oso', exampleEn: 'bear', examplePhonetic: 'OH-soh', practice: 'What does "oso" mean?', practiceAnswer: 'bear' },
  { letter: 'P', lower: 'p', name: 'pe', pronGuide: 'Like English "p", a little softer', example: 'perro', exampleEn: 'dog', examplePhonetic: 'PEH-rroh', practice: 'What does "perro" mean?', practiceAnswer: 'dog' },
  { letter: 'Q', lower: 'q', name: 'cu', pronGuide: 'Always "k" — only appears as "que"/"qui", and the u is silent', example: 'queso', exampleEn: 'cheese', examplePhonetic: 'KEH-soh', practice: 'What does "queso" mean?', practiceAnswer: 'cheese', tip: 'Q is always followed by silent u: que = "keh", qui = "kee".' },
  { letter: 'R', lower: 'r', name: 'erre', pronGuide: 'Single r: soft tap (like the "tt" in American "butter"). RR: rolled, vibrating trill', example: 'rojo', exampleEn: 'red', examplePhonetic: 'ROH-hoh', practice: 'What does "rojo" mean?', practiceAnswer: 'red', tip: 'RR is rolled. "Perro" (dog) vs "pero" (but).' },
  { letter: 'S', lower: 's', name: 'ese', pronGuide: 'Like English "s"', example: 'sol', exampleEn: 'sun', examplePhonetic: 'sohl', practice: 'What does "sol" mean?', practiceAnswer: 'sun' },
  { letter: 'T', lower: 't', name: 'te', pronGuide: 'Like English "t", softer — tongue touches teeth', example: 'taza', exampleEn: 'cup', examplePhonetic: 'TAH-sah', practice: 'What does "taza" mean?', practiceAnswer: 'cup' },
  { letter: 'U', lower: 'u', name: 'u', pronGuide: 'Like "oo" (as in "moon")', example: 'uva', exampleEn: 'grape', examplePhonetic: 'OO-vah', practice: 'What does "uva" mean?', practiceAnswer: 'grape' },
  { letter: 'V', lower: 'v', name: 'uve', pronGuide: 'Identical to Spanish "b" — lips together, soft. Never an English "v"', example: 'vaca', exampleEn: 'cow', examplePhonetic: 'BAH-kah', practice: 'What does "vaca" mean?', practiceAnswer: 'cow', tip: 'B and V sound the same in Spanish — both like a soft "b".' },
  { letter: 'W', lower: 'w', name: 'uve doble', pronGuide: 'Like English "w" — only in foreign loanwords', example: 'waffle', exampleEn: 'waffle', examplePhonetic: 'WAH-fleh', practice: 'What does "waffle" mean?', practiceAnswer: 'waffle' },
  { letter: 'X', lower: 'x', name: 'equis', pronGuide: 'Between vowels: "ks". At the start of some names: "h" (México)', example: 'taxi', exampleEn: 'taxi', examplePhonetic: 'TAHK-see', practice: 'What does "taxi" mean?', practiceAnswer: 'taxi' },
  { letter: 'Y', lower: 'y', name: 'ye', pronGuide: 'Like English "y"; alone it means "and". Sometimes like "sh" in Argentina', example: 'yo', exampleEn: 'I', examplePhonetic: 'yoh', practice: 'What does "yo" mean?', practiceAnswer: 'I' },
  { letter: 'Z', lower: 'z', name: 'zeta', pronGuide: '"th" (Spain) or "s" (Latin America) — never "z" as in "zoo"', example: 'zapato', exampleEn: 'shoe', examplePhonetic: 'sah-PAH-toh', practice: 'What does "zapato" mean?', practiceAnswer: 'shoe' },
];

export const VOWELS: LetterEntry[] = SPANISH_ALPHABET.filter((l) => 'AEIOU'.includes(l.letter));

export interface SpecialLesson {
  id: string;
  title: string;
  summary: string;
  rules: { rule: string; example: string; exampleEn: string }[];
  tip: string;
}

export const SPECIAL_SOUND_LESSONS: SpecialLesson[] = [
  {
    id: 'nn', title: 'The letter Ñ', summary: 'Spanish has a letter English doesn\'t: Ñ (eñe). It makes the "ny" sound from "canyon".',
    rules: [
      { rule: 'Ñ always sounds like "ny"', example: 'niño', exampleEn: 'boy' },
      { rule: 'It never changes sound', example: 'piñata', exampleEn: 'piñata' },
      { rule: 'Often appears before a vowel', example: 'mañana', exampleEn: 'tomorrow / morning' },
    ],
    tip: 'Wiggle your tongue — Ñ is made with the middle of the tongue against the hard palate.',
  },
  {
    id: 'rr', title: 'R and RR', summary: 'Spanish has two "r" sounds: a soft tap (r) and a vibrating roll (rr).',
    rules: [
      { rule: 'Single r between vowels = one quick tap', example: 'pero', exampleEn: 'but' },
      { rule: 'Double r = strong rolled trill', example: 'perro', exampleEn: 'dog' },
      { rule: 'R at the start of a word is rolled too', example: 'rojo', exampleEn: 'red' },
    ],
    tip: 'Practice the trill by saying "butter" fast with an American accent, then add vibration.',
  },
  {
    id: 'j', title: 'The J sound', summary: 'Spanish J is a strong, raspy "h" — never the English "j" in "jump".',
    rules: [
      { rule: 'J = throaty breath, like "loch"', example: 'jugar', exampleEn: 'to play' },
      { rule: 'Same sound as G before e/i', example: 'gente', exampleEn: 'people' },
      { rule: 'Common in imperatives: "¡Ojalá!"', example: 'ojalá', exampleEn: 'hopefully' },
    ],
    tip: 'Exhale harder than an English "h" — it comes from the throat.',
  },
  {
    id: 'h', title: 'The silent H', summary: 'Spanish H is always silent. Words that start with H begin with a vowel sound.',
    rules: [
      { rule: 'H is never pronounced', example: 'hola', exampleEn: 'hello' },
      { rule: '"H" inside words is silent too', example: 'ahora', exampleEn: 'now' },
      { rule: 'The ch combination sounds like "ch" in "chip"', example: 'mucho', exampleEn: 'a lot' },
    ],
    tip: 'Just pretend the H isn\'t there — read the word as if it started with the next letter.',
  },
  {
    id: 'll', title: 'LL and Y', summary: 'LL (elle) usually sounds like English "y". In parts of Spain and South America it sounds like "sh".',
    rules: [
      { rule: 'LL = "y" sound in most of the Spanish-speaking world', example: 'llave', exampleEn: 'key' },
      { rule: 'LL = "sh" in Buenos Aires (Argentina/Uruguay)', example: 'yo me llamo', exampleEn: 'my name is' },
      { rule: 'Y alone means "and"', example: 'tú y yo', exampleEn: 'you and I' },
    ],
    tip: 'In Mexico and most of Central/South America, "ll" sounds just like "y".',
  },
  {
    id: 'g', title: 'The two faces of G', summary: 'G is hard ("go") before a/o/u, and a throaty "h" before e/i.',
    rules: [
      { rule: 'Ga, Go, Gu = hard "g"', example: 'gato', exampleEn: 'cat' },
      { rule: 'Ge, Gi = strong "h"', example: 'gente', exampleEn: 'people' },
      { rule: 'Gue/Gui keep the hard g; the u is silent', example: 'guitarra', exampleEn: 'guitar' },
    ],
    tip: 'To say hard "g" before e/i, Spanish inserts a silent u: guerra = "GEH-rrah".',
  },
  {
    id: 'c', title: 'C: hard and soft', summary: 'C is "k" before a/o/u, and soft before e/i.',
    rules: [
      { rule: 'Ca, Co, Cu = "k"', example: 'casa', exampleEn: 'house' },
      { rule: 'Ce, Ci = "th" (Spain) or "s" (Latin America)', example: 'cielo', exampleEn: 'sky' },
      { rule: '-ción endings are very common: "th"/"s" + yohn', example: 'canción', exampleEn: 'song' },
    ],
    tip: 'Think of "casa vs. cielo" — same letter, two different sounds.',
  },
  {
    id: 'vb', title: 'B and V sound alike', summary: 'Spanish B and V are pronounced identically — a soft, lip-together "b".',
    rules: [
      { rule: 'Both letters = soft "b"', example: 'vaca', exampleEn: 'cow' },
      { rule: 'Between vowels, the lips barely touch', example: 'saber', exampleEn: 'to know' },
      { rule: 'Spelling is the only difference', example: 'beso / vaso', exampleEn: 'kiss / glass' },
    ],
    tip: 'If you fully close your lips for B and V, you\'re doing it right for both.',
  },
];
