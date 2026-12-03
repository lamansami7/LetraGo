import type { Level } from './types';

export const LEVEL_5: Level = {
  id: 'level-5',
  number: 5,
  title: 'Intermediate Spanish',
  subtitle: 'Past, future & richer sentences',
  description: 'Go beyond the present: past and future tenses, reflexive verbs, object pronouns, connectors, and real reading and listening practice.',
  color: 'brand',
  difficulty: 'advanced',
  units: [
    {
      id: 'l5-u1',
      title: 'New Tenses',
      lessons: [
        {
          id: 'present-review', title: 'Present Tense Review', description: 'Lock in everything before the past arrives.', xp: 30, icon: 'RefreshCw',
          activities: [
            { type: 'match', pairs: [
              { es: 'hablo', en: 'I speak' }, { es: 'comes', en: 'you eat' }, { es: 'vive', en: 'he/she lives' }, { es: 'somos', en: 'we are' }, { es: 'tienen', en: 'they have' },
            ], explanation: 'Mixed -ar, -er, -ir and irregular verbs.' },
            { type: 'multiple-choice', question: 'Conjugate "ir" for "yo":', options: ['iro', 'voy', 'vas', 'va'], answerIndex: 1, explanation: 'Ir is wildly irregular: voy, vas, va, vamos, van.' },
            { type: 'fill-blank', sentence: 'Nosotros _____ español todos los días. (speak)', answer: 'hablamos', options: ['hablo', 'hablas', 'hablamos', 'hablan'], explanation: 'Hablamos = we speak.' },
            { type: 'true-false', statement: '"Yo soy veinte años" is the correct way to say your age.', answer: false, explanation: 'Age uses tener: "Tengo veinte años".' },
            { type: 'translate', direction: 'en-es', prompt: 'They live in Mexico.', answer: 'ellos viven en méxico', accept: ['viven en méxico', 'ellos viven en mexico'], explanation: 'Vivir → viven.' },
            { type: 'type-answer', prompt: 'Conjugate "hacer" for "yo" (irregular!).', answer: 'hago', hint: 'Hacer → yo ___', explanation: 'Hacer is irregular in yo: hago.' },
          ],
        },
        {
          id: 'past-intro', title: 'Past Tense Introduction', description: 'Preterite vs. imperfect — your first step into the past.', xp: 40, icon: 'History',
          activities: [
            { type: 'flashcard', cards: [
              { es: 'hablé', en: 'I spoke (preterite — completed)', example: 'Ayer hablé con ella.' },
              { es: 'hablaba', en: 'I was speaking (imperfect — ongoing)', example: 'Siempre hablaba español en casa.' },
              { es: 'comí', en: 'I ate (preterite)', example: 'Ayer comí paella.' },
              { es: 'era', en: 'I was / it was (imperfect of ser)', example: 'Era una profesora muy amable.' },
            ] },
            { type: 'multiple-choice', question: '"Ayer ___ al cine" — which fits?', options: ['voy', 'iba', 'fui', 'iré'], answerIndex: 2, explanation: 'Ayer (yesterday) signals a completed action → preterite: fui = I went.' },
            { type: 'multiple-choice', question: '"Cuando era niño, ___ en Madrid" — which fits?', options: ['vivo', 'viví', 'vivía', 'viviré'], answerIndex: 2, explanation: 'A past routine/state → imperfect: vivía = I used to live / was living.' },
            { type: 'fill-blank', sentence: 'La semana pasada yo _____ un examen. (had/took)', answer: 'tuve', options: ['tengo', 'tuve', 'tenía', 'tendré'], explanation: 'Preterite of tener: tuve.' },
            { type: 'listen', text: 'ayer comí tacos', question: 'What did the speaker eat yesterday?', options: ['Pizza', 'Tacos', 'Sushi', 'Salad'], answerIndex: 1, explanation: 'Comí = I ate (preterite).' },
            { type: 'translate', direction: 'es-en', prompt: '¿Qué hiciste ayer?', answer: 'what did you do yesterday', accept: ['what did you do yesterday?'], explanation: 'Hiciste = preterite of hacer (you did/made).' },
          ],
        },
        {
          id: 'future-intro', title: 'Future Tense Introduction', description: 'Mañana hablaré… and the all-purpose "ir + a" future.', xp: 40, icon: 'Telescope',
          activities: [
            { type: 'multiple-choice', question: 'Which is the easiest everyday future?', options: ['Ir + a + infinitive', 'Future tense endings', 'Present tense only', 'Conditional'], answerIndex: 0, explanation: '"Voy a estudiar" = I am going to study — the everyday future.' },
            { type: 'multiple-choice', question: '"Voy a viajar a México" means…', options: ['I travel to Mexico', 'I am going to travel to Mexico', 'I traveled to Mexico', 'I would travel to Mexico'], answerIndex: 1, explanation: 'Ir + a + infinitive = going to.' },
            { type: 'fill-blank', sentence: 'Mañana yo _____ al médico. (am going to go)', answer: 'voy a ir', options: ['voy a ir', 'iba a ir', 'iré a ir', 'fui a ir'], explanation: 'Ir + a + infinitive: voy a ir.' },
            { type: 'match', pairs: [
              { es: 'hablaré', en: 'I will speak' }, { es: 'comerás', en: 'you will eat' }, { es: 'vivirá', en: 'he/she will live' }, { es: 'seremos', en: 'we will be' },
            ], explanation: 'Formal future endings: -é, -ás, -á, -emos, -án attached to the infinitive.' },
            { type: 'scramble', words: ['Voy', 'a', 'estudiar', 'esta', 'noche'], answer: 'Voy a estudiar esta noche', explanation: 'I am going to study tonight.' },
            { type: 'translate', direction: 'en-es', prompt: 'Tomorrow we will travel to Cancún.', answer: 'mañana viajaremos a cancún', accept: ['mañana vamos a viajar a cancún'], explanation: 'Viajaremos (formal) or vamos a viajar (everyday) — both correct!' },
          ],
        },
        {
          id: 'reflexive', title: 'Reflexive Verbs', description: 'Me levanto, te duchas — verbs that point back at you.', xp: 40, icon: 'Repeat',
          activities: [
            { type: 'flashcard', cards: [
              { es: 'levantarse', en: 'to get up', example: 'Me levanto a las siete.' },
              { es: 'ducharse', en: 'to shower', example: 'Te duchas por la mañana.' },
              { es: 'acostarse', en: 'to go to bed', example: 'Se acuesta tarde.' },
              { es: 'llamarse', en: 'to be called', example: 'Me llamo Ana.' },
            ] },
            { type: 'multiple-choice', question: 'Where does the reflexive pronoun go?', options: ['After the verb', 'Before the conjugated verb', 'At the end of the sentence', 'Anywhere'], answerIndex: 1, explanation: 'Before the conjugated verb: Me levanto, te duchas, se peina.' },
            { type: 'fill-blank', sentence: 'Yo _____ a las siete. (get up)', answer: 'me levanto', options: ['me levanto', 'te levantas', 'se levanta', 'levanto'], explanation: 'Levantarse → me levanto.' },
            { type: 'fill-blank', sentence: 'Ella _____ por la noche. (goes to bed)', answer: 'se acuesta', options: ['me acuesto', 'te acuestas', 'se acuesta', 'acuesta'], explanation: 'Acostarse is stem-changing: se acuesta.' },
            { type: 'match', pairs: [
              { es: 'me', en: 'myself' }, { es: 'te', en: 'yourself' }, { es: 'se', en: 'himself/herself' }, { es: 'nos', en: 'ourselves' },
            ], explanation: 'Reflexive pronouns.' },
            { type: 'translate', direction: 'es-en', prompt: 'Nos duchamos antes de desayunar.', answer: 'we shower before breakfast', accept: ['we take a shower before breakfast'], explanation: 'Nos duchamos = we shower.' },
          ],
        },
      ],
    },
    {
      id: 'l5-u2',
      title: 'Fluency Skills',
      lessons: [
        {
          id: 'object-pronouns', title: 'Direct & Indirect Objects', description: 'Lo, la, le, les — replace the noun like a native.', xp: 40, icon: 'Replace',
          activities: [
            { type: 'match', pairs: [
              { es: 'lo', en: 'it/him (masc. direct)' }, { es: 'la', en: 'it/her (fem. direct)' }, { es: 'le', en: 'to him/her (indirect)' }, { es: 'los', en: 'them (masc. direct)' },
            ], explanation: 'Object pronouns go before the verb.' },
            { type: 'multiple-choice', question: 'Replace "Veo el coche" with a pronoun:', options: ['La veo', 'Lo veo', 'Le veo', 'Los veo'], answerIndex: 1, explanation: 'Coche is masculine singular → lo: Lo veo.' },
            { type: 'fill-blank', sentence: '—¿Tienes las llaves? —Sí, _____ tengo.', answer: 'las', options: ['lo', 'la', 'los', 'las'], explanation: 'Llaves is feminine plural → las: Las tengo.' },
            { type: 'fill-blank', sentence: '_____ di el regalo a María. (I gave her)', answer: 'le', options: ['lo', 'la', 'le', 'les'], explanation: 'Indirect object for "to her" → le.' },
            { type: 'true-false', statement: 'In "Le doy un libro a Juan", "le" and "a Juan" refer to the same person.', answer: true, explanation: 'Spanish often doubles the indirect object: le … a Juan.' },
            { type: 'translate', direction: 'en-es', prompt: 'I don\'t know him.', answer: 'no lo conozco', accept: ['no le conozco'], explanation: 'Conocer + direct object → lo: No lo conozco.' },
          ],
        },
        {
          id: 'connectors', title: 'Connecting Sentences', description: 'Pero, porque, entonces — glue your ideas together.', xp: 35, icon: 'Link',
          activities: [
            { type: 'match', pairs: [
              { es: 'pero', en: 'but' }, { es: 'porque', en: 'because' }, { es: 'entonces', en: 'so / then' }, { es: 'además', en: 'besides / moreover' }, { es: 'aunque', en: 'although' },
            ], explanation: 'Connectors turn choppy sentences into real speech.' },
            { type: 'fill-blank', sentence: 'Quiero ir al cine, _____ no tengo dinero.', answer: 'pero', options: ['pero', 'porque', 'entonces', 'además'], explanation: 'pero = but — contrast.' },
            { type: 'fill-blank', sentence: 'No fui al trabajo _____ estaba enfermo.', answer: 'porque', options: ['pero', 'porque', 'además', 'aunque'], explanation: 'porque = because — reason.' },
            { type: 'scramble', words: ['Aunque', 'llovía,', 'fuimos', 'a', 'la', 'playa'], answer: 'Aunque llovía, fuimos a la playa', explanation: 'Although it was raining, we went to the beach.' },
            { type: 'translate', direction: 'en-es', prompt: 'I like coffee, but I don\'t like tea.', answer: 'me gusta el café, pero no me gusta el té', accept: ['me gusta el cafe pero no me gusta el te'], explanation: 'pero = but.' },
          ],
        },
        {
          id: 'short-stories', title: 'Reading Short Stories', description: 'Comprehension from a real mini-story: El Viaje de Ana.', xp: 45, icon: 'BookOpenText',
          activities: [
            { type: 'flashcard', cards: [
              { es: 'El viaje de Ana', en: 'Ana\'s trip', example: 'Read the story on this page twice, then answer.' },
              { es: 'El verano pasado…', en: 'Last summer…', example: 'El verano pasado, Ana viajó a México.' },
              { es: '…visitó a su familia', en: '…she visited her family', example: 'Visitó a su familia en Oaxaca.' },
              { es: '…comió mole negro', en: '…she ate mole negro', example: 'Comió mole negro — ¡le encantó!' },
            ] },
            { type: 'multiple-choice', question: 'Story: "Ana viajó a México el verano pasado". When did Ana travel?', options: ['Last winter', 'Last summer', 'Next month', 'Yesterday'], answerIndex: 1, explanation: 'El verano pasado = last summer.' },
            { type: 'multiple-choice', question: 'Story: "Visitó a su familia en Oaxaca". Where did she visit family?', options: ['In Madrid', 'In Cancún', 'In Oaxaca', 'In Buenos Aires'], answerIndex: 2, explanation: 'En Oaxaca — a state in southern Mexico.' },
            { type: 'multiple-choice', question: 'Story: "Comió mole negro y le encantó". How did she feel about the mole?', options: ['She hated it', 'She loved it', 'She didn\'t try it', 'She felt sick'], answerIndex: 1, explanation: 'Le encantó = she loved it.' },
            { type: 'true-false', statement: 'Ana traveled to Mexico with her parents.', answer: false, explanation: 'The story says she visited her family in Oaxaca — it does not mention traveling with her parents.' },
            { type: 'translate', direction: 'es-en', prompt: 'Ana viajó a México.', answer: 'ana traveled to mexico', explanation: 'Viajó = preterite of viajar (she traveled).' },
          ],
        },
        {
          id: 'listening-comprehension', title: 'Listening Comprehension', description: 'Train your ear with native-speed Spanish.', xp: 40, icon: 'Headphones',
          activities: [
            { type: 'listen', text: 'mañana por la mañana tengo una cita con el doctor', question: 'What does the speaker have tomorrow morning?', options: ['A meeting with a friend', 'A doctor\'s appointment', 'A flight', 'A class'], answerIndex: 1, explanation: 'Una cita con el doctor = a doctor\'s appointment.' },
            { type: 'listen', text: 'prefiero el té sin azúcar', question: 'How does the speaker prefer tea?', options: ['With milk', 'With sugar', 'Without sugar', 'With honey'], answerIndex: 2, explanation: 'Sin azúcar = without sugar.' },
            { type: 'listen', text: 'la semana pasada visitamos el museo', question: 'When did they visit the museum?', options: ['This week', 'Last week', 'Next week', 'Yesterday'], answerIndex: 1, explanation: 'La semana pasada = last week.' },
            { type: 'listen', text: '¿podrías repetir eso más despacio, por favor?', question: 'What is the speaker asking?', options: ['To repeat that more slowly', 'To speak louder', 'To write it down', 'To spell it'], answerIndex: 0, explanation: '¿Podrías repetir… más despacio? = Could you repeat… more slowly?' },
            { type: 'listen', text: 'estoy aprendiendo español desde hace seis meses', question: 'How long has the speaker been learning Spanish?', options: ['Six days', 'Six weeks', 'Six months', 'Six years'], answerIndex: 2, explanation: 'Desde hace seis meses = for six months.' },
            { type: 'type-answer', prompt: 'Type what you hear: "¿Dónde está la biblioteca?" (question marks optional)', answer: '¿dónde está la biblioteca?', accept: ['dónde está la biblioteca', 'donde esta la biblioteca', '¿dónde está la biblioteca?'], hint: 'Where is the…', explanation: '¿Dónde está la biblioteca? = Where is the library?' },
          ],
        },
      ],
    },
  ],
};
