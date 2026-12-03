// LetraGo vocabulary dictionary — searchable Spanish–English entries.
export type VocabCategory =
  | 'everyday' | 'food' | 'family' | 'school' | 'travel' | 'numbers'
  | 'colors' | 'animals' | 'verbs' | 'time' | 'body' | 'home';

export interface VocabEntry {
  id: string;
  es: string;
  en: string;
  pos: string;          // part of speech
  pron: string;         // simple-English pronunciation guide
  example: string;
  exampleEn: string;
  category: VocabCategory;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const v = (
  es: string, en: string, pos: string, pron: string,
  example: string, exampleEn: string, category: VocabCategory,
  difficulty: VocabEntry['difficulty'] = 'beginner',
): VocabEntry => ({
  id: es.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
  es, en, pos, pron, example, exampleEn, category, difficulty,
});

export const VOCABULARY: VocabEntry[] = [
  // everyday
  v('hola', 'hello', 'interjection', 'OH-lah', '¡Hola! ¿Cómo estás?', 'Hello! How are you?', 'everyday'),
  v('adiós', 'goodbye', 'interjection', 'ah-DYOSS', 'Adiós, hasta mañana.', 'Goodbye, see you tomorrow.', 'everyday'),
  v('por favor', 'please', 'phrase', 'por fah-VOR', 'Un café, por favor.', 'A coffee, please.', 'everyday'),
  v('gracias', 'thank you', 'interjection', 'GRAH-syass', 'Muchas gracias por todo.', 'Thank you very much for everything.', 'everyday'),
  v('de nada', 'you\'re welcome', 'phrase', 'deh NAH-dah', '—Gracias. —De nada.', '—Thanks. —You\'re welcome.', 'everyday'),
  v('sí', 'yes', 'adverb', 'see', 'Sí, me gusta.', 'Yes, I like it.', 'everyday'),
  v('no', 'no', 'adverb', 'noh', 'No, no puedo.', 'No, I can\'t.', 'everyday'),
  v('perdón', 'sorry / excuse me', 'interjection', 'pehr-DOHN', 'Perdón, ¿qué hora es?', 'Excuse me, what time is it?', 'everyday'),
  v('buenos días', 'good morning', 'phrase', 'BWEH-nos DEE-ass', 'Buenos días, señor.', 'Good morning, sir.', 'everyday'),
  v('buenas tardes', 'good afternoon', 'phrase', 'BWEH-nahs TAR-dess', 'Buenas tardes a todos.', 'Good afternoon, everyone.', 'everyday'),
  v('buenas noches', 'good night / evening', 'phrase', 'BWEH-nahs NOH-chess', 'Buenas noches, que duermas bien.', 'Good night, sleep well.', 'everyday'),
  v('¿cómo estás?', 'how are you?', 'phrase', 'KOH-moh es-TAHS', '¿Cómo estás hoy?', 'How are you today?', 'everyday'),
  v('muy bien', 'very well', 'phrase', 'moo-ee bee-EN', 'Estoy muy bien, gracias.', 'I am very well, thanks.', 'everyday'),
  v('lo siento', 'I\'m sorry', 'phrase', 'loh SYEN-toh', 'Lo siento mucho.', 'I\'m very sorry.', 'everyday'),
  v('¿qué tal?', 'how\'s it going?', 'phrase', 'keh tahl', '¡Hola! ¿Qué tal?', 'Hi! How\'s it going?', 'everyday', 'intermediate'),
  // food
  v('agua', 'water', 'noun', 'AH-gwah', 'Quiero agua, por favor.', 'I want water, please.', 'food'),
  v('pan', 'bread', 'noun', 'pahn', 'El pan está fresco.', 'The bread is fresh.', 'food'),
  v('leche', 'milk', 'noun', 'LEH-cheh', 'Tomo leche por la mañana.', 'I drink milk in the morning.', 'food'),
  v('queso', 'cheese', 'noun', 'KEH-soh', 'Me gusta el queso.', 'I like cheese.', 'food'),
  v('manzana', 'apple', 'noun', 'mahn-SAH-nah', 'La manzana es roja.', 'The apple is red.', 'food'),
  v('pollo', 'chicken', 'noun', 'POH-yoh', 'Voy a cocinar pollo.', 'I\'m going to cook chicken.', 'food'),
  v('arroz', 'rice', 'noun', 'ah-RROSS', 'El arroz con pollo es delicioso.', 'Chicken with rice is delicious.', 'food'),
  v('café', 'coffee', 'noun', 'kah-FEH', 'Un café con leche, por favor.', 'A coffee with milk, please.', 'food'),
  v('jugo', 'juice', 'noun', 'HOO-goh', 'El jugo de naranja es natural.', 'The orange juice is fresh.', 'food'),
  v('huevo', 'egg', 'noun', 'WEH-voh', 'Quiero dos huevos.', 'I want two eggs.', 'food'),
  v('pescado', 'fish (food)', 'noun', 'pes-KAH-doh', 'Hoy cenamos pescado.', 'Tonight we\'re having fish.', 'food'),
  v('fruta', 'fruit', 'noun', 'FROO-tah', 'La fruta es saludable.', 'Fruit is healthy.', 'food'),
  v('verduras', 'vegetables', 'noun', 'ver-DOO-rahs', 'Las verduras son importantes.', 'Vegetables are important.', 'food', 'intermediate'),
  v('desayuno', 'breakfast', 'noun', 'deh-sah-YOO-noh', 'El desayuno es a las ocho.', 'Breakfast is at eight.', 'food', 'intermediate'),
  v('cena', 'dinner', 'noun', 'SEH-nah', 'La cena está lista.', 'Dinner is ready.', 'food', 'intermediate'),
  v('cuenta', 'bill / check', 'noun', 'KWEHN-tah', 'La cuenta, por favor.', 'The check, please.', 'food', 'intermediate'),
  // family
  v('madre', 'mother', 'noun', 'MAH-dreh', 'Mi madre es doctora.', 'My mother is a doctor.', 'family'),
  v('padre', 'father', 'noun', 'PAH-dreh', 'Mi padre trabaja mucho.', 'My father works a lot.', 'family'),
  v('hermana', 'sister', 'noun', 'er-MAH-nah', 'Mi hermana es estudiante.', 'My sister is a student.', 'family'),
  v('hermano', 'brother', 'noun', 'er-MAH-noh', 'Mi hermano tiene quince años.', 'My brother is fifteen.', 'family'),
  v('abuela', 'grandmother', 'noun', 'ah-BWEH-lah', 'Mi abuela cocina muy bien.', 'My grandmother cooks very well.', 'family'),
  v('abuelo', 'grandfather', 'noun', 'ah-BWEH-loh', 'Mi abuelo cuenta historias.', 'My grandfather tells stories.', 'family'),
  v('tía', 'aunt', 'noun', 'TEE-ah', 'Mi tía vive en Madrid.', 'My aunt lives in Madrid.', 'family'),
  v('tío', 'uncle', 'noun', 'TEE-oh', 'Mi tío toca la guitarra.', 'My uncle plays guitar.', 'family'),
  v('primo', 'cousin (male)', 'noun', 'PREE-moh', 'Mi primo juega fútbol.', 'My cousin plays soccer.', 'family'),
  v('prima', 'cousin (female)', 'noun', 'PREE-mah', 'Mi prima estudia medicina.', 'My cousin studies medicine.', 'family'),
  v('hija', 'daughter', 'noun', 'EE-hah', 'Tienen una hija.', 'They have a daughter.', 'family', 'intermediate'),
  v('esposo', 'husband', 'noun', 'es-POH-soh', 'Su esposo es ingeniero.', 'Her husband is an engineer.', 'family', 'intermediate'),
  // school
  v('escuela', 'school', 'noun', 'es-KWEH-lah', 'Voy a la escuela.', 'I go to school.', 'school'),
  v('libro', 'book', 'noun', 'LEE-broh', 'El libro está en la mesa.', 'The book is on the table.', 'school'),
  v('bolígrafo', 'pen', 'noun', 'boh-LEE-grah-foh', '¿Tienes un bolígrafo?', 'Do you have a pen?', 'school'),
  v('lápiz', 'pencil', 'noun', 'LAH-peess', 'Escribo con lápiz.', 'I write with a pencil.', 'school'),
  v('profesor', 'teacher (male)', 'noun', 'proh-feh-SOR', 'El profesor explica la lección.', 'The teacher explains the lesson.', 'school'),
  v('estudiante', 'student', 'noun', 'es-too-DYAN-teh', 'Soy estudiante de español.', 'I am a Spanish student.', 'school'),
  v('clase', 'class', 'noun', 'KLAH-seh', 'La clase empieza a las nueve.', 'Class starts at nine.', 'school'),
  v('mochila', 'backpack', 'noun', 'moh-CHEE-lah', 'Mi mochila es azul.', 'My backpack is blue.', 'school'),
  v('pregunta', 'question', 'noun', 'preh-GOON-tah', 'Tengo una pregunta.', 'I have a question.', 'school'),
  v('examen', 'exam', 'noun', 'ek-SAH-men', 'El examen es el viernes.', 'The exam is on Friday.', 'school', 'intermediate'),
  v('tarea', 'homework', 'noun', 'tah-REH-ah', 'Tengo mucha tarea.', 'I have a lot of homework.', 'school', 'intermediate'),
  // travel
  v('aeropuerto', 'airport', 'noun', 'ah-eh-roh-PWER-toh', 'El aeropuerto está lejos.', 'The airport is far away.', 'travel', 'intermediate'),
  v('hotel', 'hotel', 'noun', 'oh-TEHL', 'El hotel tiene piscina.', 'The hotel has a pool.', 'travel', 'intermediate'),
  v('maleta', 'suitcase', 'noun', 'mah-LEH-tah', 'Hago la maleta mañana.', 'I pack the suitcase tomorrow.', 'travel', 'intermediate'),
  v('billete', 'ticket', 'noun', 'bee-YEH-teh', 'Compro un billete de tren.', 'I buy a train ticket.', 'travel', 'intermediate'),
  v('playa', 'beach', 'noun', 'PLAH-yah', 'Vamos a la playa el domingo.', 'We go to the beach on Sunday.', 'travel'),
  v('ciudad', 'city', 'noun', 'syoo-DAHD', 'Madrid es una ciudad grande.', 'Madrid is a big city.', 'travel', 'intermediate'),
  v('calle', 'street', 'noun', 'KAH-yeh', 'Vivo en la calle Mayor.', 'I live on Main Street.', 'travel', 'intermediate'),
  v('izquierda', 'left', 'noun', 'ees-kee-EHR-dah', 'Gira a la izquierda.', 'Turn left.', 'travel', 'intermediate'),
  v('derecha', 'right', 'noun', 'deh-REH-chah', 'A la derecha está el museo.', 'On the right is the museum.', 'travel', 'intermediate'),
  v('recto', 'straight ahead', 'adverb', 'REK-toh', 'Sigue recto por esta calle.', 'Go straight along this street.', 'travel', 'intermediate'),
  // numbers (spoken forms)
  v('cero', 'zero', 'number', 'SEH-roh', 'El cero es un número.', 'Zero is a number.', 'numbers'),
  v('uno', 'one', 'number', 'OO-noh', 'Tengo un hermano.', 'I have one brother.', 'numbers'),
  v('dos', 'two', 'number', 'dohs', 'Dos cafés, por favor.', 'Two coffees, please.', 'numbers'),
  v('tres', 'three', 'number', 'trehs', 'Son las tres.', 'It is three o\'clock.', 'numbers'),
  v('cuatro', 'four', 'number', 'KWAH-troh', 'Cuatro personas en la mesa.', 'Four people at the table.', 'numbers'),
  v('cinco', 'five', 'number', 'SEEN-koh', 'Tengo cinco dólares.', 'I have five dollars.', 'numbers'),
  v('seis', 'six', 'number', 'sayss', 'Seis días de trabajo.', 'Six days of work.', 'numbers'),
  v('siete', 'seven', 'number', 'SYEH-teh', 'Siete días tiene la semana.', 'The week has seven days.', 'numbers'),
  v('ocho', 'eight', 'number', 'OH-choh', 'Son las ocho en punto.', 'It\'s eight o\'clock sharp.', 'numbers'),
  v('nueve', 'nine', 'number', 'NWEH-veh', 'Nueve estudiantes en clase.', 'Nine students in class.', 'numbers'),
  v('diez', 'ten', 'number', 'dyess', 'Cuenta hasta diez.', 'Count to ten.', 'numbers'),
  v('veinte', 'twenty', 'number', 'VAYN-teh', 'Veinte minutos, por favor.', 'Twenty minutes, please.', 'numbers'),
  v('treinta', 'thirty', 'number', 'TRAYN-tah', 'Treinta días tiene noviembre.', 'Thirty days has November.', 'numbers'),
  v('cien', 'one hundred', 'number', 'syen', 'Cien por ciento.', 'One hundred percent.', 'numbers'),
  // colors
  v('rojo', 'red', 'adjective', 'ROH-hoh', 'El coche es rojo.', 'The car is red.', 'colors'),
  v('azul', 'blue', 'adjective', 'ah-SOOL', 'El cielo es azul.', 'The sky is blue.', 'colors'),
  v('verde', 'green', 'adjective', 'VEHR-deh', 'La hierba es verde.', 'The grass is green.', 'colors'),
  v('amarillo', 'yellow', 'adjective', 'ah-mah-REE-yoh', 'El sol es amarillo.', 'The sun is yellow.', 'colors'),
  v('negro', 'black', 'adjective', 'NEH-groh', 'El gato es negro.', 'The cat is black.', 'colors'),
  v('blanco', 'white', 'adjective', 'BLAHN-koh', 'La nieve es blanca.', 'Snow is white.', 'colors'),
  v('naranja', 'orange', 'adjective/noun', 'nah-RAHN-hah', 'Me gusta el color naranja.', 'I like the color orange.', 'colors'),
  v('rosa', 'pink', 'adjective/noun', 'ROH-sah', 'Las flores son rosas.', 'The flowers are pink.', 'colors'),
  v('morado', 'purple', 'adjective', 'moh-RAH-doh', 'El libro es morado.', 'The book is purple.', 'colors'),
  v('gris', 'gray', 'adjective', 'grees', 'El elefante es gris.', 'The elephant is gray.', 'colors'),
  v('marrón', 'brown', 'adjective', 'mah-RROHN', 'Los zapatos son marrones.', 'The shoes are brown.', 'colors'),
  // animals
  v('perro', 'dog', 'noun', 'PEH-rroh', 'Mi perro es muy amable.', 'My dog is very friendly.', 'animals'),
  v('gato', 'cat', 'noun', 'GAH-toh', 'El gato duerme mucho.', 'The cat sleeps a lot.', 'animals'),
  v('pájaro', 'bird', 'noun', 'PAH-hah-roh', 'El pájaro canta en la mañana.', 'The bird sings in the morning.', 'animals'),
  v('caballo', 'horse', 'noun', 'kah-BAH-yoh', 'El caballo corre rápido.', 'The horse runs fast.', 'animals'),
  v('vaca', 'cow', 'noun', 'BAH-kah', 'La vaca come hierba.', 'The cow eats grass.', 'animals'),
  v('pez', 'fish (animal)', 'noun', 'pess', 'El pez nada en el agua.', 'The fish swims in the water.', 'animals'),
  v('oso', 'bear', 'noun', 'OH-soh', 'El oso vive en el bosque.', 'The bear lives in the forest.', 'animals'),
  v('conejo', 'rabbit', 'noun', 'koh-NEH-hoh', 'El conejo come zanahorias.', 'The rabbit eats carrots.', 'animals'),
  v('elefante', 'elephant', 'noun', 'eh-leh-FAHN-teh', 'El elefante es enorme.', 'The elephant is enormous.', 'animals'),
  v('serpiente', 'snake', 'noun', 'ser-PYEN-teh', 'La serpiente es larga.', 'The snake is long.', 'animals'),
  // verbs
  v('ser', 'to be (permanent)', 'verb', 'sehr', 'Quiero ser médico.', 'I want to be a doctor.', 'verbs', 'intermediate'),
  v('estar', 'to be (state/location)', 'verb', 'es-TAR', 'Estoy en casa.', 'I am at home.', 'verbs', 'intermediate'),
  v('tener', 'to have', 'verb', 'teh-NEHR', 'Tengo hambre.', 'I am hungry.', 'verbs', 'intermediate'),
  v('ir', 'to go', 'verb', 'eer', 'Voy al parque.', 'I go to the park.', 'verbs', 'intermediate'),
  v('hacer', 'to do / to make', 'verb', 'ah-SEHR', 'Hago la tarea.', 'I do my homework.', 'verbs', 'intermediate'),
  v('hablar', 'to speak', 'verb', 'ah-BLAR', 'Hablo un poco de español.', 'I speak a little Spanish.', 'verbs', 'intermediate'),
  v('comer', 'to eat', 'verb', 'koh-MEHR', 'Comemos juntos los domingos.', 'We eat together on Sundays.', 'verbs', 'intermediate'),
  v('vivir', 'to live', 'verb', 'vee-VEER', 'Vivo en Iowa.', 'I live in Iowa.', 'verbs', 'intermediate'),
  v('aprender', 'to learn', 'verb', 'ah-pren-DEHR', 'Aprendo español cada día.', 'I learn Spanish every day.', 'verbs', 'intermediate'),
  v('trabajar', 'to work', 'verb', 'trah-bah-HAR', 'Trabajo de lunes a viernes.', 'I work Monday to Friday.', 'verbs', 'intermediate'),
  v('gustar', 'to like (lit. to please)', 'verb', 'goos-TAR', 'Me gusta la música.', 'I like music.', 'verbs', 'intermediate'),
  v('poder', 'to be able to', 'verb', 'poh-DEHR', 'Puedo ayudarte.', 'I can help you.', 'verbs', 'advanced'),
  // time
  v('hoy', 'today', 'adverb', 'oy', 'Hoy es lunes.', 'Today is Monday.', 'time'),
  v('mañana', 'tomorrow / morning', 'adverb/noun', 'mah-NYAH-nah', 'Mañana voy al médico.', 'Tomorrow I go to the doctor.', 'time'),
  v('ayer', 'yesterday', 'adverb', 'ah-YEHR', 'Ayer comí paella.', 'Yesterday I ate paella.', 'time'),
  v('semana', 'week', 'noun', 'seh-MAH-nah', 'La semana tiene siete días.', 'The week has seven days.', 'time'),
  v('mes', 'month', 'noun', 'mess', 'Este mes estudio mucho.', 'This month I study a lot.', 'time'),
  v('año', 'year', 'noun', 'AH-nyoh', 'El año tiene doce meses.', 'The year has twelve months.', 'time'),
  v('lunes', 'Monday', 'noun', 'LOO-ness', 'El lunes empieza la clase.', 'Class starts on Monday.', 'time'),
  v('martes', 'Tuesday', 'noun', 'MAR-tess', 'El martes hay examen.', 'There is an exam on Tuesday.', 'time'),
  v('miércoles', 'Wednesday', 'noun', 'MYEHR-koh-less', 'El miércoles voy al cine.', 'On Wednesday I go to the movies.', 'time'),
  v('jueves', 'Thursday', 'noun', 'HWEH-vess', 'El jueves tenemos reunión.', 'We have a meeting on Thursday.', 'time'),
  v('viernes', 'Friday', 'noun', 'VYEHR-ness', 'El viernes celebramos.', 'On Friday we celebrate.', 'time'),
  v('sábado', 'Saturday', 'noun', 'SAH-bah-doh', 'El sábado descanso.', 'On Saturday I rest.', 'time'),
  v('domingo', 'Sunday', 'noun', 'doh-MEEN-goh', 'El domingo veo a mi familia.', 'On Sunday I see my family.', 'time'),
  v('enero', 'January', 'noun', 'eh-NEH-roh', 'Mi cumpleaños es en enero.', 'My birthday is in January.', 'time'),
  v('diciembre', 'December', 'noun', 'dee-SYEM-breh', 'En diciembre celebramos la Navidad.', 'In December we celebrate Christmas.', 'time'),
  // body
  v('cabeza', 'head', 'noun', 'kah-BEH-sah', 'Me duele la cabeza.', 'My head hurts.', 'body', 'intermediate'),
  v('mano', 'hand', 'noun', 'MAH-noh', 'Lávate las manos.', 'Wash your hands.', 'body', 'intermediate'),
  v('ojo', 'eye', 'noun', 'OH-hoh', 'Tiene los ojos azules.', 'He has blue eyes.', 'body', 'intermediate'),
  v('corazón', 'heart', 'noun', 'koh-rah-SOHN', 'El corazón late.', 'The heart beats.', 'body', 'advanced'),
  // home
  v('casa', 'house / home', 'noun', 'KAH-sah', 'Mi casa es tu casa.', 'My house is your house.', 'home'),
  v('cocina', 'kitchen', 'noun', 'koh-SEE-nah', 'La cocina está limpia.', 'The kitchen is clean.', 'home', 'intermediate'),
  v('dormitorio', 'bedroom', 'noun', 'dor-mee-TOH-ryoh', 'Mi dormitorio es pequeño.', 'My bedroom is small.', 'home', 'intermediate'),
  v('mesa', 'table', 'noun', 'MEH-sah', 'El libro está sobre la mesa.', 'The book is on the table.', 'home', 'intermediate'),
  v('silla', 'chair', 'noun', 'SEE-yah', 'Siéntate en la silla.', 'Sit down on the chair.', 'home', 'intermediate'),
  v('puerta', 'door', 'noun', 'PWER-tah', 'Cierra la puerta, por favor.', 'Close the door, please.', 'home', 'intermediate'),
];

export const CATEGORY_LABELS: Record<VocabCategory, string> = {
  everyday: 'Everyday Phrases',
  food: 'Food & Drinks',
  family: 'Family',
  school: 'School',
  travel: 'Travel',
  numbers: 'Numbers',
  colors: 'Colors',
  animals: 'Animals',
  verbs: 'Verbs',
  time: 'Time & Dates',
  body: 'Body',
  home: 'Home',
};

export function searchDictionary(query: string, category: VocabCategory | 'all'): VocabEntry[] {
  const q = query.trim().toLowerCase();
  return VOCABULARY.filter((w) => {
    if (category !== 'all' && w.category !== category) return false;
    if (!q) return true;
    return (
      w.es.toLowerCase().includes(q) ||
      w.en.toLowerCase().includes(q) ||
      w.example.toLowerCase().includes(q)
    );
  });
}
