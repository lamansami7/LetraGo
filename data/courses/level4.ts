import type { Level } from './types';

export const LEVEL_4: Level = {
  id: 'level-4',
  number: 4,
  title: 'Everyday Conversations',
  subtitle: 'Real-world Spanish for daily life',
  description: 'Restaurants, shops, directions, school, hobbies, family and plans — the conversations you will actually have.',
  color: 'navy',
  difficulty: 'intermediate',
  units: [
    {
      id: 'l4-u1',
      title: 'Out in the World',
      lessons: [
        {
          id: 'ordering-food', title: 'Ordering Food', description: 'Quisiera…, la cuenta, por favor — dine out confidently.', xp: 35, icon: 'UtensilsCrossed',
          activities: [
            { type: 'flashcard', cards: [
              { es: 'Quisiera…', en: 'I would like… (polite)', example: 'Quisiera un café.' },
              { es: '¿Qué me recomienda?', en: 'What do you recommend?', example: '¿Qué me recomienda?' },
              { es: 'La cuenta, por favor', en: 'The check, please', example: 'La cuenta, por favor.' },
              { es: '¿Está incluido el servicio?', en: 'Is the tip included?', example: '¿Está incluido el servicio?' },
            ] },
            { type: 'multiple-choice', question: 'How do you politely say "I would like a table for two"?', options: ['Quiero una mesa para dos', 'Quisiera una mesa para dos', 'Dame una mesa para dos', 'Necesito dos mesas'], answerIndex: 1, explanation: 'Quisiera… is the polite, conditional "I would like…".' },
            { type: 'listen', text: 'la cuenta por favor', question: 'What does the customer ask for?', options: ['The menu', 'The check', 'Water', 'Dessert'], answerIndex: 1, explanation: 'La cuenta = the bill/check.' },
            { type: 'scramble', words: ['Quisiera', 'la', 'por', 'cuenta,', 'favor'], answer: 'Quisiera la cuenta, por favor', explanation: 'I would like the check, please.' },
            { type: 'fill-blank', sentence: '¿Está incluido el _____? (tip/service)', answer: 'servicio', options: ['servicio', 'menú', 'plato', 'precio'], explanation: 'El servicio = the service/tip.' },
            { type: 'translate', direction: 'en-es', prompt: 'The food was delicious.', answer: 'la comida estaba deliciosa', accept: ['la comida era deliciosa', 'la comida estuvo deliciosa'], explanation: 'Estar for a temporary condition: La comida estaba deliciosa.' },
          ],
        },
        {
          id: 'shopping', title: 'Shopping', description: '¿Cuánto cuesta? — prices, sizes, and bargaining.', xp: 30, icon: 'ShoppingBag',
          activities: [
            { type: 'match', pairs: [
              { es: '¿Cuánto cuesta?', en: 'How much does it cost?' }, { es: 'caro', en: 'expensive' }, { es: 'barato', en: 'cheap' }, { es: 'talla', en: 'size' }, { es: 'descuento', en: 'discount' },
            ], explanation: 'Survival kit for any shop.' },
            { type: 'multiple-choice', question: 'How do you ask "Where is the fitting room?"', options: ['¿Dónde está el probador?', '¿Dónde está la tienda?', '¿Cuánto cuesta?', '¿Qué talla es?'], answerIndex: 0, explanation: 'El probador = the fitting room.' },
            { type: 'fill-blank', sentence: 'Es demasiado _____. (expensive)', answer: 'caro', options: ['caro', 'barato', 'grande', 'pequeño'], explanation: 'Caro = expensive; barato = cheap.' },
            { type: 'listen', text: '¿tiene una talla más grande?', question: 'What does the shopper ask?', options: ['Do you have a smaller size?', 'Do you have a bigger size?', 'How much is this?', 'Do you have a discount?'], answerIndex: 1, explanation: 'Una talla más grande = a bigger size.' },
            { type: 'type-answer', prompt: 'Type "How much does it cost?" in Spanish.', answer: '¿cuánto cuesta?', accept: ['cuánto cuesta', 'cuanto cuesta'], hint: '¿Cuánto = how much…', explanation: '¿Cuánto cuesta? = How much does it cost?' },
            { type: 'true-false', statement: '"¿Me puede hacer un descuento?" asks for a discount.', answer: true, explanation: 'Can you give me a discount? — perfect for markets.' },
          ],
        },
        {
          id: 'directions', title: 'Asking for Directions', description: 'A la izquierda, recto — never be lost again.', xp: 30, icon: 'Map',
          activities: [
            { type: 'match', pairs: [
              { es: 'a la izquierda', en: 'to the left' }, { es: 'a la derecha', en: 'to the right' }, { es: 'recto', en: 'straight ahead' }, { es: 'cerca', en: 'near' }, { es: 'lejos', en: 'far' },
            ], explanation: 'The five direction words.' },
            { type: 'multiple-choice', question: 'How do you ask "Where is the train station?"', options: ['¿Qué es la estación?', '¿Dónde está la estación de tren?', '¿Dónde va el tren?', '¿Cuándo llega el tren?'], answerIndex: 1, explanation: '¿Dónde está…? = Where is…?' },
            { type: 'listen', text: 'siga recto y gire a la derecha', question: 'What are the directions?', options: ['Go straight and turn left', 'Go straight and turn right', 'Turn left then right', 'Go straight, it\'s on the left'], answerIndex: 1, explanation: 'Siga recto = go straight; gire a la derecha = turn right.' },
            { type: 'fill-blank', sentence: 'La farmacia está _____ del banco. (next to)', answer: 'al lado', options: ['al lado', 'debajo', 'encima', 'detrás'], explanation: 'Al lado de = next to.' },
            { type: 'scramble', words: ['¿Dónde', 'está', 'el', 'museo?'], answer: '¿Dónde está el museo?', explanation: 'Where is the museum?' },
            { type: 'translate', direction: 'en-es', prompt: 'Is it far from here?', answer: '¿está lejos de aquí?', accept: ['está lejos de aquí', '¿está lejos de aqui?'], explanation: 'Lejos de aquí = far from here.' },
          ],
        },
      ],
    },
    {
      id: 'l4-u2',
      title: 'Life & Relationships',
      lessons: [
        {
          id: 'school-life', title: 'Talking About School', description: 'Subjects, teachers, schedules — the student life.', xp: 30, icon: 'GraduationCap',
          activities: [
            { type: 'match', pairs: [
              { es: 'matemáticas', en: 'math' }, { es: 'historia', en: 'history' }, { es: 'ciencias', en: 'science' }, { es: 'inglés', en: 'English' }, { es: 'el examen', en: 'the exam' },
            ], explanation: 'School subjects in Spanish.' },
            { type: 'multiple-choice', question: '"Tengo mucha tarea" means…', options: ['I have a big class', 'I have a lot of homework', 'I have no homework', 'I like homework'], answerIndex: 1, explanation: 'Tarea = homework. Mucha tarea = a lot of homework.' },
            { type: 'fill-blank', sentence: 'Mi materia favorita es _____. (history)', answer: 'historia', options: ['historia', 'literatura', 'arte'], explanation: 'La historia = history. (Materia = school subject.)' },
            { type: 'listen', text: 'el examen es el viernes', question: 'When is the exam?', options: ['Thursday', 'Friday', 'Wednesday', 'Monday'], answerIndex: 1, explanation: 'El examen es el viernes = the exam is on Friday.' },
            { type: 'translate', direction: 'es-en', prompt: 'Me gusta mi profesor de español.', answer: 'i like my spanish teacher', explanation: 'Me gusta + my Spanish teacher.' },
            { type: 'type-answer', prompt: 'Type "homework" in Spanish.', answer: 'tarea', hint: 'Starts with t', explanation: 'La tarea = homework.' },
          ],
        },
        {
          id: 'hobbies', title: 'Talking About Hobbies', description: 'Me gusta…, juego a… — share what you love.', xp: 30, icon: 'Gamepad2',
          activities: [
            { type: 'match', pairs: [
              { es: 'me gusta leer', en: 'I like to read' }, { es: 'juego al fútbol', en: 'I play soccer' }, { es: 'toco la guitarra', en: 'I play guitar' }, { es: 'escucho música', en: 'I listen to music' }, { es: 'cocino', en: 'I cook' },
            ], explanation: 'Hobbies use me gusta or the verb for the activity.' },
            { type: 'multiple-choice', question: 'How do you say "I like to swim"?', options: ['Me gusta nado', 'Me gusta nadar', 'Me gusto nadar', 'Me gusta nadando'], answerIndex: 1, explanation: 'Me gusta + infinitive: Me gusta nadar.' },
            { type: 'fill-blank', sentence: 'A ella le _____ bailar. (she likes)', answer: 'gusta', options: ['gusta', 'gusto', 'gustan', 'gustas'], explanation: 'A ella le gusta + infinitive — one form regardless of person.' },
            { type: 'scramble', words: ['Me', 'leer', 'gusta'], answer: 'Me gusta leer', explanation: 'I like to read.' },
            { type: 'listen', text: 'juego al tenis los sábados', question: 'What does the speaker do on Saturdays?', options: ['Plays soccer', 'Plays tennis', 'Swims', 'Reads'], answerIndex: 1, explanation: 'Juego al tenis = I play tennis.' },
            { type: 'translate', direction: 'en-es', prompt: 'I like cooking very much.', answer: 'me gusta mucho cocinar', accept: ['me gusta cocinar mucho'], explanation: 'Mucho usually goes before the infinitive.' },
          ],
        },
        {
          id: 'family-talk', title: 'Talking About Family', description: 'Describing the people you love.', xp: 30, icon: 'Heart',
          activities: [
            { type: 'match', pairs: [
              { es: 'mi madre', en: 'my mother' }, { es: 'mi papá', en: 'my dad' }, { es: 'mis abuelos', en: 'my grandparents' }, { es: 'mi prima', en: 'my (female) cousin' }, { es: 'mi familia', en: 'my family' },
            ], explanation: 'Possessive mi/mis agrees with what is possessed.' },
            { type: 'fill-blank', sentence: '_____ abuelos viven con nosotros. (my)', answer: 'mis', options: ['mi', 'mis', 'míos', 'tus'], explanation: 'Mis + plural: mis abuelos. Mi + singular: mi abuela.' },
            { type: 'scramble', words: ['Tiene', 'tres', 'hermanos', 'mi', 'amigo'], answer: 'Mi amigo tiene tres hermanos', explanation: 'My friend has three siblings.' },
            { type: 'listen', text: 'mi hermana es estudiante de medicina', question: 'What does the speaker\'s sister study?', options: ['Law', 'Medicine', 'Engineering', 'Art'], answerIndex: 1, explanation: 'De medicina = of medicine.' },
            { type: 'translate', direction: 'es-en', prompt: 'Mi familia es muy grande.', answer: 'my family is very big', accept: ['my family is very large'], explanation: 'Grande can mean big or large.' },
            { type: 'type-answer', prompt: 'Type "my mother" in Spanish (two words).', answer: 'mi madre', hint: 'mi + …', explanation: 'Mi madre.' },
          ],
        },
        {
          id: 'making-plans', title: 'Making Plans', description: '¿Vamos a…? — suggest, accept, decline.', xp: 35, icon: 'CalendarCheck',
          activities: [
            { type: 'flashcard', cards: [
              { es: '¿Vamos a…?', en: 'Shall we go…?', example: '¿Vamos al cine?' },
              { es: 'Me gustaría, pero…', en: 'I\'d like to, but…', example: 'Me gustaría, pero tengo tarea.' },
              { es: '¡Claro que sí!', en: 'Of course!', example: '—¿Vienes? —¡Claro que sí!' },
              { es: '¿A qué hora?', en: 'At what time?', example: '—¿A qué hora? —A las siete.' },
            ] },
            { type: 'multiple-choice', question: 'How do you suggest "Shall we go to the movies?"', options: ['Vamos al cine', '¿Vamos al cine?', 'Voy al cine', 'Fue al cine'], answerIndex: 1, explanation: 'Question intonation makes it a suggestion: ¿Vamos al cine?' },
            { type: 'listen', text: 'nos vemos a las siete en el parque', question: 'When and where?', options: ['Six at the park', 'Seven at the park', 'Seven at home', 'Eight at the park'], answerIndex: 1, explanation: 'A las siete = at seven; en el parque = at the park.' },
            { type: 'fill-blank', sentence: 'Lo siento, no puedo, tengo _____. (homework)', answer: 'tarea', options: ['tarea', 'dinero', 'sed', 'prisa'], explanation: 'The classic polite excuse: tengo tarea.' },
            { type: 'scramble', words: ['¿Quieres', 'ir', 'al', 'cine', 'conmigo?'], answer: '¿Quieres ir al cine conmigo?', explanation: 'Do you want to go to the movies with me?' },
            { type: 'translate', direction: 'en-es', prompt: 'Let\'s meet at eight.', answer: 'nos vemos a las ocho', accept: ['nos vemos a las ocho', 'quedamos a las ocho'], explanation: 'Nos vemos = see you / let\'s meet.' },
          ],
        },
        {
          id: 'everyday-talk', title: 'Everyday Conversations', description: 'Mi día a día — small talk about your daily routine.', xp: 35, icon: 'MessagesSquare',
          activities: [
            { type: 'match', pairs: [
              { es: '¿Qué tal tu día?', en: 'How is your day?' }, { es: 'estoy ocupado', en: 'I am busy' }, { es: 'qué bien', en: 'how nice' }, { es: 'no pasa nada', en: 'no problem' }, { es: 'hasta luego', en: 'see you later' },
            ], explanation: 'Small-talk essentials.' },
            { type: 'multiple-choice', question: 'How do you say "See you later"?', options: ['Hasta luego', 'Buenos días', 'De nada', 'Por supuesto'], answerIndex: 0, explanation: 'Hasta luego = see you later.' },
            { type: 'listen', text: 'estoy muy cansado hoy', question: 'How does the speaker feel?', options: ['Very happy', 'Very tired', 'Very angry', 'Very hungry'], answerIndex: 1, explanation: 'Cansado = tired. Muy cansado = very tired.' },
            { type: 'fill-blank', sentence: 'No _____ nada, tranquilo. (no problem)', answer: 'pasa', options: ['pasa', 'habla', 'come', 'vive'], explanation: 'No pasa nada = no problem, it is nothing.' },
            { type: 'scramble', words: ['¿Qué', 'tu', 'tal', 'día?'], answer: '¿Qué tal tu día?', explanation: 'How is your day?' },
            { type: 'translate', direction: 'en-es', prompt: 'I am fine, thanks.', answer: 'estoy bien, gracias', accept: ['estoy bien gracias', 'muy bien gracias'], explanation: 'Estoy bien = I am fine.' },
          ],
        },
      ],
    },
  ],
};
