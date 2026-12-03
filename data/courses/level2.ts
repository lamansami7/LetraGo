import type { Level } from './types';

export const LEVEL_2: Level = {
  id: 'level-2',
  number: 2,
  title: 'Beginner Spanish',
  subtitle: 'Words, gender & simple sentences',
  description: 'Build your core vocabulary: colors, family, food, animals, and school. Learn gendered articles, plurals, and adjective agreement to make simple sentences.',
  color: 'leaf',
  difficulty: 'beginner',
  units: [
    {
      id: 'l2-u1',
      title: 'Everyday Words',
      lessons: [
        {
          id: 'colors', title: 'Colors', description: 'Rojo, azul, verde — describe everything around you.', xp: 25, icon: 'Palette',
          activities: [
            { type: 'match', pairs: [
              { es: 'rojo', en: 'red' }, { es: 'azul', en: 'blue' }, { es: 'verde', en: 'green' }, { es: 'amarillo', en: 'yellow' }, { es: 'blanco', en: 'white' },
            ], explanation: 'Five core colors — match them until they are reflexes.' },
            { type: 'multiple-choice', question: 'What color is "negro"?', options: ['brown', 'black', 'gray', 'green'], answerIndex: 1, explanation: 'Negro = black.' },
            { type: 'fill-blank', sentence: 'El cielo es _____. (blue)', answer: 'azul', options: ['azul', 'rojo', 'verde', 'rosa'], explanation: 'The sky is blue: el cielo es azul.' },
            { type: 'listen', text: 'amarillo', question: 'Which color did you hear?', options: ['orange', 'yellow', 'purple', 'pink'], answerIndex: 1, explanation: 'Amarillo = yellow.' },
            { type: 'true-false', statement: 'In Spanish, adjectives usually go AFTER the noun.', answer: true, explanation: '"El coche rojo" = the red car — adjective after noun.' },
            { type: 'translate', direction: 'en-es', prompt: 'white', answer: 'blanco', explanation: 'Blanco = white (feminine: blanca).' },
          ],
        },
        {
          id: 'family', title: 'Family Members', description: 'Madre, padre, hermanos — talk about your family.', xp: 25, icon: 'Users',
          activities: [
            { type: 'match', pairs: [
              { es: 'madre', en: 'mother' }, { es: 'padre', en: 'father' }, { es: 'hermana', en: 'sister' }, { es: 'hermano', en: 'brother' }, { es: 'abuela', en: 'grandmother' },
            ], explanation: 'Core family vocabulary.' },
            { type: 'multiple-choice', question: '"Mi tía" means…', options: ['my uncle', 'my cousin', 'my aunt', 'my sister'], answerIndex: 2, explanation: 'Tía = aunt. (Tío = uncle.)' },
            { type: 'listen', text: 'mi abuelo', question: 'Who is "mi abuelo"?', options: ['my grandmother', 'my grandfather', 'my cousin', 'my brother'], answerIndex: 1, explanation: 'Abuelo = grandfather. Abuela = grandmother.' },
            { type: 'scramble', words: ['Mi', 'doctora', 'es', 'madre'], answer: 'Mi madre es doctora', explanation: 'My mother is a doctor.' },
            { type: 'fill-blank', sentence: 'Mi _____ tiene quince años. (brother)', answer: 'hermano', options: ['hermano', 'hermana', 'hijo', 'primo'], explanation: 'Hermano = brother.' },
            { type: 'type-answer', prompt: 'Type the Spanish word for "cousin" (male).', answer: 'primo', hint: 'Sounds like "PREE-moh"', explanation: 'Primo = male cousin; prima = female cousin.' },
          ],
        },
        {
          id: 'food-drinks', title: 'Food & Drinks', description: 'Agua, pan, café — order and talk food.', xp: 30, icon: 'UtensilsCrossed',
          activities: [
            { type: 'match', pairs: [
              { es: 'agua', en: 'water' }, { es: 'pan', en: 'bread' }, { es: 'leche', en: 'milk' }, { es: 'queso', en: 'cheese' }, { es: 'pollo', en: 'chicken' },
            ], explanation: 'Five food essentials.' },
            { type: 'multiple-choice', question: 'What is "manzana"?', options: ['orange', 'apple', 'banana', 'grape'], answerIndex: 1, explanation: 'Manzana = apple.' },
            { type: 'listen', text: 'un café con leche', question: 'What did the customer order?', options: ['A black coffee', 'A coffee with milk', 'A tea', 'A hot chocolate'], answerIndex: 1, explanation: 'Un café con leche = a coffee with milk.' },
            { type: 'fill-blank', sentence: 'Quiero _____, por favor. (water)', answer: 'agua', options: ['agua', 'vino', 'jugo', 'café'], explanation: 'Quiero agua = I want water.' },
            { type: 'translate', direction: 'es-en', prompt: 'El pan está fresco.', answer: 'the bread is fresh', explanation: 'El pan = the bread; está fresco = is fresh.' },
            { type: 'true-false', statement: '"Pescado" means fish as an animal (alive).', answer: false, explanation: 'Pescado = fish as food. A live fish is "pez".' },
            { type: 'type-answer', prompt: 'Type the Spanish word for "rice".', answer: 'arroz', hint: 'Starts with "a", double r', explanation: 'Arroz = rice.' },
          ],
        },
        {
          id: 'animals', title: 'Animals', description: 'Perro, gato, pájaro — the animal kingdom.', xp: 25, icon: 'PawPrint',
          activities: [
            { type: 'match', pairs: [
              { es: 'perro', en: 'dog' }, { es: 'gato', en: 'cat' }, { es: 'pájaro', en: 'bird' }, { es: 'caballo', en: 'horse' }, { es: 'pez', en: 'fish' },
            ], explanation: 'The five most common animal words.' },
            { type: 'multiple-choice', question: '"Mi conejo" means…', options: ['my duck', 'my rabbit', 'my mouse', 'my parrot'], answerIndex: 1, explanation: 'Conejo = rabbit.' },
            { type: 'listen', text: 'el oso', question: 'Which animal did you hear?', options: ['the bear', 'the bull', 'the wolf', 'the fox'], answerIndex: 0, explanation: 'El oso = the bear.' },
            { type: 'fill-blank', sentence: 'El _____ nada en el agua. (fish)', answer: 'pez', options: ['pez', 'perro', 'pájaro', 'oso'], explanation: 'El pez nada — the fish swims.' },
            { type: 'translate', direction: 'en-es', prompt: 'the horse', answer: 'el caballo', explanation: 'El caballo = the horse.' },
            { type: 'type-answer', prompt: 'Type the Spanish word for "cat".', answer: 'gato', hint: 'Starts with G', explanation: 'Gato = cat.' },
          ],
        },
      ],
    },
    {
      id: 'l2-u2',
      title: 'Building Sentences',
      lessons: [
        {
          id: 'articles', title: 'Articles: el, la, los, las', description: 'Every Spanish noun has a gender. Learn the articles.', xp: 30, icon: 'BookOpen',
          activities: [
            { type: 'multiple-choice', question: 'Which is the masculine singular article?', options: ['la', 'los', 'el', 'las'], answerIndex: 2, explanation: 'El = the (masculine singular): el libro.' },
            { type: 'match', pairs: [
              { es: 'el', en: 'the (m. sing.)' }, { es: 'la', en: 'the (f. sing.)' }, { es: 'los', en: 'the (m. plural)' }, { es: 'las', en: 'the (f. plural)' },
            ], explanation: 'Four articles, one job: agree with gender and number.' },
            { type: 'fill-blank', sentence: '_____ manzana es roja. (the)', answer: 'la', options: ['el', 'la', 'los', 'las'], explanation: 'Manzana is feminine: la manzana.' },
            { type: 'fill-blank', sentence: '_____ libros están en la mesa. (the)', answer: 'los', options: ['el', 'la', 'los', 'las'], explanation: 'Libros is masculine plural: los libros.' },
            { type: 'true-false', statement: 'Most nouns ending in -a are feminine.', answer: true, explanation: '-a → feminine (la mesa). -o → masculine (el libro). Exceptions exist!' },
            { type: 'type-answer', prompt: 'Type the article for: ___ escuela (the school)', answer: 'la', hint: 'Escuela is feminine', explanation: 'La escuela.' },
          ],
        },
        {
          id: 'adjectives', title: 'Basic Adjectives', description: 'Grande, pequeño, bonito — describing words that agree.', xp: 30, icon: 'Sparkles',
          activities: [
            { type: 'match', pairs: [
              { es: 'grande', en: 'big' }, { es: 'pequeño', en: 'small' }, { es: 'bonito', en: 'pretty' }, { es: 'nuevo', en: 'new' }, { es: 'viejo', en: 'old' },
            ], explanation: 'Adjectives usually follow the noun in Spanish.' },
            { type: 'multiple-choice', question: 'How do you say "the red car"?', options: ['El rojo coche', 'El coche rojo', 'La coche roja', 'El coche roja'], answerIndex: 1, explanation: 'Adjective after noun: el coche rojo.' },
            { type: 'fill-blank', sentence: 'Mi casa es _____. (big, feminine)', answer: 'grande', options: ['grande', 'grandes', 'grando', 'granda'], explanation: 'Grande ends in -e so it doesn\'t change for gender (only for plural).' },
            { type: 'true-false', statement: '"La mesa roja" is correct for "the red table" (feminine).', answer: true, explanation: 'Roja takes -a to agree with la mesa.' },
            { type: 'scramble', words: ['es', 'El', 'muy', 'perro', 'bonito'], answer: 'El perro es muy bonito', explanation: 'The dog is very pretty.' },
            { type: 'translate', direction: 'en-es', prompt: 'the big house', answer: 'la casa grande', explanation: 'House = la casa; big = grande → la casa grande.' },
          ],
        },
        {
          id: 'plurals', title: 'Singular & Plural', description: 'Add -s or -es and never make a plural mistake again.', xp: 30, icon: 'Copy',
          activities: [
            { type: 'multiple-choice', question: 'What is the plural of "libro"?', options: ['libros', 'libroes', 'libres', 'libroses'], answerIndex: 0, explanation: 'Words ending in a vowel add -s: libro → libros.' },
            { type: 'multiple-choice', question: 'What is the plural of "papel" (paper)?', options: ['papels', 'papeles', 'papelís', 'papelses'], answerIndex: 1, explanation: 'Words ending in a consonant add -es: papel → papeles.' },
            { type: 'fill-blank', sentence: 'Las _____ son nuevas. (the houses)', answer: 'casas', options: ['casa', 'casas', 'casaes', 'casses'], explanation: 'La casa → las casas.' },
            { type: 'match', pairs: [
              { es: 'el gato', en: 'los gatos' }, { es: 'la flor', en: 'las flores' }, { es: 'el lápiz', en: 'los lápices' }, { es: 'la ciudad', en: 'las ciudades' },
            ], explanation: 'Consonant endings → -es; z changes to -ces (lápiz → lápices).' },
            { type: 'true-false', statement: '"El sofá" becomes "los sofás" in the plural.', answer: true, explanation: 'Vowel ending → -s, so sofá → sofás.' },
            { type: 'type-answer', prompt: 'Type the plural of "mujer" (woman).', answer: 'mujeres', hint: 'Consonant + es', explanation: 'Mujer → mujeres.' },
          ],
        },
        {
          id: 'simple-sentences', title: 'Simple Sentences', description: 'Put it together: Soy…, Tengo…, Me gusta…', xp: 35, icon: 'MessageCircle',
          activities: [
            { type: 'scramble', words: ['estudiante', 'Soy'], answer: 'Soy estudiante', explanation: 'I am a student — ser for identity.' },
            { type: 'scramble', words: ['hambre', 'Tengo'], answer: 'Tengo hambre', explanation: 'I am hungry — literally "I have hunger".' },
            { type: 'fill-blank', sentence: 'Me _____ la música. (I like)', answer: 'gusta', options: ['gusta', 'gusto', 'gustas', 'gustan'], explanation: 'Me gusta = I like (literally "it pleases me").' },
            { type: 'multiple-choice', question: 'How do you say "I have two dogs"?', options: ['Soy dos perros', 'Tengo dos perros', 'Estoy dos perros', 'Me gustan dos perros'], answerIndex: 1, explanation: 'Tener = to have. Tengo dos perros.' },
            { type: 'listen', text: 'me gusta el español', question: 'What does the speaker say?', options: ['I like Spanish', 'I speak Spanish', 'I study Spanish', 'I need Spanish'], answerIndex: 0, explanation: 'Me gusta el español = I like Spanish.' },
            { type: 'translate', direction: 'en-es', prompt: 'I am twenty years old.', answer: 'tengo veinte años', accept: ['tengo veinte anos', 'yo tengo veinte años'], explanation: 'Age uses tener: Tengo veinte años.' },
          ],
        },
      ],
    },
  ],
};
