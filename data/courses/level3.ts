import type { Level } from './types';

export const LEVEL_3: Level = {
  id: 'level-3',
  number: 3,
  title: 'Building Sentences',
  subtitle: 'Verbs, pronouns & questions',
  description: 'Unlock Spanish grammar: subject pronouns, ser vs. estar, tener, regular -ar/-er/-ir verbs, questions, and negatives.',
  color: 'sun',
  difficulty: 'intermediate',
  units: [
    {
      id: 'l3-u1',
      title: 'The Verb Engine',
      lessons: [
        {
          id: 'pronouns', title: 'Subject Pronouns', description: 'Yo, tú, él, ella — who is doing what.', xp: 25, icon: 'PersonStanding',
          activities: [
            { type: 'match', pairs: [
              { es: 'yo', en: 'I' }, { es: 'tú', en: 'you (informal)' }, { es: 'él', en: 'he' }, { es: 'ella', en: 'she' }, { es: 'nosotros', en: 'we' },
            ], explanation: 'The core subject pronouns.' },
            { type: 'multiple-choice', question: 'Which pronoun means "you" (formal)?', options: ['tú', 'usted', 'vosotros', 'vos'], answerIndex: 1, explanation: 'Usted = you (formal, singular). Also used with 3rd person verbs.' },
            { type: 'multiple-choice', question: 'How do you say "they" (all-male or mixed group)?', options: ['ellas', 'ellos', 'ustedes', 'nosotros'], answerIndex: 1, explanation: 'Ellos = they (masculine/mixed). Ellas = all-female group.' },
            { type: 'true-false', statement: 'Spanish usually drops the subject pronoun because the verb ending shows who acts.', answer: true, explanation: '"Hablo" already means "I speak" — "yo" is only for emphasis.' },
            { type: 'listen', text: 'nosotros hablamos', question: 'Who is speaking?', options: ['I speak', 'You speak', 'We speak', 'They speak'], answerIndex: 2, explanation: 'Nosotros hablamos = we speak.' },
            { type: 'type-answer', prompt: 'Type the Spanish pronoun for "we" (masculine).', answer: 'nosotros', hint: 'Starts with n', explanation: 'Nosotros = we.' },
          ],
        },
        {
          id: 'ser-estar', title: 'Ser vs. Estar', description: 'Both mean "to be" — learn when to use each.', xp: 40, icon: 'Scale',
          activities: [
            { type: 'flashcard', cards: [
              { es: 'ser', en: 'permanent/identity — soy, eres, es', example: 'Soy profesor.' },
              { es: 'estar', en: 'temporary state/location — estoy, estás, está', example: 'Estoy cansado.' },
              { es: 'Ella es alta.', en: 'She is tall (identity)', example: 'ser + adjective of description' },
              { es: 'Ella está en casa.', en: 'She is at home (location)', example: 'estar + place' },
            ] },
            { type: 'multiple-choice', question: 'Which verb for location? "Madrid ___ en España."', options: ['es', 'está', 'son', 'están'], answerIndex: 1, explanation: 'Location always uses estar: Madrid está en España.' },
            { type: 'multiple-choice', question: 'Which verb for identity? "Ella ___ doctora."', options: ['está', 'es', 'están', 'estás'], answerIndex: 1, explanation: 'Identity/profession uses ser: Ella es doctora.' },
            { type: 'fill-blank', sentence: 'Yo _____ cansado hoy. (I am)', answer: 'estoy', options: ['soy', 'estoy', 'somos', 'eres'], explanation: 'Tiredness is a temporary state → estar: estoy cansado.' },
            { type: 'fill-blank', sentence: 'Ellos _____ de México. (they are)', answer: 'son', options: ['son', 'están', 'sois', 'estás'], explanation: 'Origin uses ser: Ellos son de México.' },
            { type: 'true-false', statement: '"Estoy profesor" is wrong — you must say "Soy profesor".', answer: true, explanation: 'Profession/identity = ser. "Estoy profesor" would be meaningless.' },
            { type: 'translate', direction: 'es-en', prompt: '¿Cómo estás?', answer: 'how are you', accept: ['how are you?'], explanation: '¿Cómo estás? uses estar — it asks about your current state.' },
          ],
        },
        {
          id: 'tener', title: 'Tener — To Have', description: 'Tengo, tienes, tiene — and Spanish\'s secret "have" expressions.', xp: 30, icon: 'Hand',
          activities: [
            { type: 'match', pairs: [
              { es: 'tengo', en: 'I have' }, { es: 'tienes', en: 'you have' }, { es: 'tiene', en: 'he/she has' }, { es: 'tenemos', en: 'we have' },
            ], explanation: 'Tener conjugated in the present tense.' },
            { type: 'multiple-choice', question: 'How do you say "I am hungry"?', options: ['Soy hambre', 'Estoy hambre', 'Tengo hambre', 'Hago hambre'], answerIndex: 2, explanation: 'Spanish uses tener for hunger/thirst/age/fear: Tengo hambre.' },
            { type: 'fill-blank', sentence: 'Marta _____ dos hermanos. (has)', answer: 'tiene', options: ['tengo', 'tienes', 'tiene', 'tenemos'], explanation: 'Third person singular of tener = tiene.' },
            { type: 'multiple-choice', question: '"Tengo miedo" literally means…', options: ['I have fear', 'I am afraid', 'Both — and they are the same thing'], answerIndex: 2, explanation: 'Tengo miedo = I am afraid (literally "I have fear").' },
            { type: 'scramble', words: ['veinte', 'años', 'Yo', 'tengo'], answer: 'Yo tengo veinte años', explanation: 'Age: tener + number + años.' },
            { type: 'type-answer', prompt: 'Type "I am thirsty" in Spanish (two words).', answer: 'tengo sed', hint: 'tener + …', explanation: 'Tengo sed = I am thirsty.' },
          ],
        },
        {
          id: 'ar-verbs', title: 'Regular -AR Verbs', description: 'Hablar, trabajar, estudiar — the biggest verb family.', xp: 35, icon: 'PenLine',
          activities: [
            { type: 'flashcard', cards: [
              { es: 'hablar → hablo', en: 'I speak', example: 'Hablo español.' },
              { es: 'hablar → hablas', en: 'you speak', example: '¿Hablas inglés?' },
              { es: 'hablar → habla', en: 'he/she speaks', example: 'Ella habla francés.' },
              { es: 'hablar → hablamos', en: 'we speak', example: 'Hablamos los lunes.' },
              { es: 'hablar → hablan', en: 'they speak', example: 'Hablan muy rápido.' },
            ] },
            { type: 'multiple-choice', question: 'Conjugate "trabajar" for "yo":', options: ['trabajas', 'trabajo', 'trabaja', 'trabajamos'], answerIndex: 1, explanation: '-ar verbs: yo → -o. Trabajo = I work.' },
            { type: 'fill-blank', sentence: 'Ella _____ español todos los días. (studies)', answer: 'estudia', options: ['estudio', 'estudias', 'estudia', 'estudian'], explanation: 'Ella + estudia = she studies.' },
            { type: 'fill-blank', sentence: 'Nosotros _____ en un restaurante. (work)', answer: 'trabajamos', options: ['trabajo', 'trabaja', 'trabajamos', 'trabajan'], explanation: 'Nosotros → -amos: trabajamos.' },
            { type: 'match', pairs: [
              { es: 'yo estudio', en: 'I study' }, { es: 'tú estudias', en: 'you study' }, { es: 'ellos estudian', en: 'they study' }, { es: 'él estudia', en: 'he studies' },
            ], explanation: 'One pattern for every -ar verb.' },
            { type: 'translate', direction: 'es-en', prompt: 'Yo hablo un poco de español.', answer: 'i speak a little spanish', accept: ['i speak a bit of spanish', 'i speak a little bit of spanish'], explanation: 'Un poco de = a little of.' },
            { type: 'type-answer', prompt: 'Conjugate "cantar" (to sing) for "we".', answer: 'cantamos', hint: 'Nosotros form', explanation: 'Cantar → cantamos.' },
          ],
        },
        {
          id: 'er-ir-verbs', title: 'Regular -ER and -IR Verbs', description: 'Comer and vivir — the other two families.', xp: 35, icon: 'PenTool',
          activities: [
            { type: 'multiple-choice', question: 'Conjugate "comer" for "yo":', options: ['comeo', 'como', 'comes', 'come'], answerIndex: 1, explanation: '-er verbs: yo → -o. Como = I eat.' },
            { type: 'multiple-choice', question: 'Conjugate "vivir" for "tú":', options: ['vivo', 'vives', 'vive', 'vivís'], answerIndex: 1, explanation: '-ir verbs: tú → -es. Vives = you live.' },
            { type: 'fill-blank', sentence: 'Nosotros _____ juntos los domingos. (eat)', answer: 'comemos', options: ['como', 'comemos', 'comen', 'comes'], explanation: 'Nosotros + -emos: comemos.' },
            { type: 'fill-blank', sentence: 'Ellos _____ en Madrid. (live)', answer: 'viven', options: ['vivo', 'vive', 'viven', 'vivimos'], explanation: 'Ellos + -en: viven.' },
            { type: 'match', pairs: [
              { es: 'como', en: 'I eat' }, { es: 'comes', en: 'you eat' }, { es: 'come', en: 'he/she eats' }, { es: 'comemos', en: 'we eat' }, { es: 'comen', en: 'they eat' },
            ], explanation: 'The -er pattern. -ir is identical except nosotros/vosotros (-imos/-ís).' },
            { type: 'translate', direction: 'en-es', prompt: 'We learn Spanish.', answer: 'aprendemos español', accept: ['nosotros aprendemos español'], explanation: 'Aprender -emos → aprendemos.' },
          ],
        },
      ],
    },
    {
      id: 'l3-u2',
      title: 'Questions & Negatives',
      lessons: [
        {
          id: 'questions', title: 'Asking Questions', description: '¿Qué? ¿Dónde? ¿Cuándo? — question words and inverted marks.', xp: 30, icon: 'CircleHelp',
          activities: [
            { type: 'match', pairs: [
              { es: '¿qué?', en: 'what?' }, { es: '¿dónde?', en: 'where?' }, { es: '¿cuándo?', en: 'when?' }, { es: '¿quién?', en: 'who?' }, { es: '¿por qué?', en: 'why?' },
            ], explanation: 'Spanish questions open with an inverted ¿.' },
            { type: 'multiple-choice', question: 'Which question word means "where"?', options: ['¿qué?', '¿cómo?', '¿dónde?', '¿cuánto?'], answerIndex: 2, explanation: '¿Dónde? = where?' },
            { type: 'true-false', statement: 'Spanish questions need an opening ¿ and a closing ?.', answer: true, explanation: 'Both marks are required in writing: ¿Cómo estás?' },
            { type: 'scramble', words: ['¿Dónde', 'vives?'], answer: '¿Dónde vives?', explanation: 'Where do you live? Note the inverted mark.' },
            { type: 'listen', text: '¿qué hora es?', question: 'What is being asked?', options: ['What day is it?', 'What time is it?', 'Where are you?', 'Who is it?'], answerIndex: 1, explanation: '¿Qué hora es? = What time is it?' },
            { type: 'translate', direction: 'en-es', prompt: 'Where are you from?', answer: '¿de dónde eres?', accept: ['de dónde eres', '¿de dónde eres?'], explanation: '¿De dónde eres? = where are you from (informal).' },
          ],
        },
        {
          id: 'negatives', title: 'Negatives', description: 'No + verb — and the double negative that is NOT wrong.', xp: 25, icon: 'Ban',
          activities: [
            { type: 'multiple-choice', question: 'How do you say "I don\'t speak French"?', options: ['Yo no hablo francés', 'Yo hablo no francés', 'No yo hablo francés', 'Yo hablo francés no'], answerIndex: 0, explanation: 'Just put "no" before the verb: No hablo francés.' },
            { type: 'true-false', statement: '"No veo nada" (I don\'t see nothing) is correct Spanish.', answer: true, explanation: 'Spanish requires the double negative — unlike English.' },
            { type: 'fill-blank', sentence: 'Ella _____ come carne. (doesn\'t)', answer: 'no', options: ['no', 'nada', 'nunca', 'nadie'], explanation: 'No comes before the verb: Ella no come carne.' },
            { type: 'match', pairs: [
              { es: 'no', en: 'not' }, { es: 'nada', en: 'nothing' }, { es: 'nadie', en: 'nobody' }, { es: 'nunca', en: 'never' },
            ], explanation: 'Negative words — Spanish keeps them all in the double negative.' },
            { type: 'scramble', words: ['hablo', 'No', 'italiano'], answer: 'No hablo italiano', explanation: 'No + verb: I don\'t speak Italian.' },
            { type: 'translate', direction: 'es-en', prompt: 'Nunca como pescado.', answer: 'i never eat fish', explanation: 'Nunca = never. I never eat fish.' },
          ],
        },
        {
          id: 'describing', title: 'Describing People & Places', description: 'Alto, bajo, bonito, interesante — put adjectives to work.', xp: 30, icon: 'Image',
          activities: [
            { type: 'match', pairs: [
              { es: 'alto', en: 'tall' }, { es: 'bajo', en: 'short' }, { es: 'joven', en: 'young' }, { es: 'interesante', en: 'interesting' }, { es: 'fácil', en: 'easy' },
            ], explanation: 'Descriptive adjectives for people and things.' },
            { type: 'fill-blank', sentence: 'Mi hermano es muy _____. (tall)', answer: 'alto', options: ['alto', 'alta', 'altos', 'altas'], explanation: 'Hermano is masculine singular → alto.' },
            { type: 'fill-blank', sentence: 'Las playas de México son _____. (beautiful)', answer: 'bonitas', options: ['bonito', 'bonita', 'bonitos', 'bonitas'], explanation: 'Playas is feminine plural → bonitas.' },
            { type: 'true-false', statement: 'Adjectives in Spanish change for gender and number.', answer: true, explanation: 'Alto/alta/altos/altas — adjectives agree with their noun.' },
            { type: 'scramble', words: ['muy', 'La', 'es', 'ciudad', 'interesante'], answer: 'La ciudad es muy interesante', explanation: 'The city is very interesting.' },
            { type: 'translate', direction: 'en-es', prompt: 'She is very friendly.', answer: 'ella es muy simpática', accept: ['es muy simpática', 'ella es muy amable'], explanation: 'Simpática (nice/friendly) agrees with ella.' },
          ],
        },
      ],
    },
  ],
};
