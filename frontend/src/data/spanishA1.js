
export const SPANISH_A1_COURSE = {
  id: "builtin-spanish-a1",
  title: "Spanish A1 — Complete Beginner",
  language: "Spanish",
  languageCode: "es",
  level: "A1",
  description:
    "Start learning Spanish from the beginning. Learn greetings, pronunciation, numbers and how to introduce yourself.",
  source: "builtin",
  units: [
    {
      id: "es-a1-unit-1",
      title: "Greetings and Everyday Expressions",
      description: "Learn how to greet people and say goodbye.",
      lessonIds: ["es-a1-lesson-1", "es-a1-lesson-2"],
    },
    {
      id: "es-a1-unit-2",
      title: "The Spanish Alphabet",
      description: "Discover Spanish letters and their basic sounds.",
      lessonIds: ["es-a1-lesson-3", "es-a1-lesson-4"],
    },
    {
      id: "es-a1-unit-3",
      title: "Numbers 1–20",
      description: "Learn to recognise, read and use Spanish numbers.",
      lessonIds: ["es-a1-lesson-5", "es-a1-lesson-6"],
    },
    {
      id: "es-a1-unit-4",
      title: "Introducing Yourself",
      description: "Say your name, age and nationality in Spanish.",
      lessonIds: ["es-a1-lesson-7", "es-a1-lesson-8"],
    },
  ],
};

export const SPANISH_A1_LESSONS = [
  // UNIT 1 — GREETINGS
  {
    id: "es-a1-lesson-1",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-1",
    title: "Basic Greetings",
    durationMinutes: 8,
    explanation:
      "Spanish greetings change depending on the time of day. Hola is a friendly greeting that can be used at almost any time.",
    vocabulary: [
      { word: "Hola", translation: "Hello", pronunciation: "OH-lah" },
      { word: "Buenos días", translation: "Good morning", pronunciation: "BWEH-nos DEE-ahs" },
      { word: "Buenas tardes", translation: "Good afternoon", pronunciation: "BWEH-nas TAR-des" },
      { word: "Buenas noches", translation: "Good evening / Good night", pronunciation: "BWEH-nas NOH-ches" },
      { word: "Adiós", translation: "Goodbye", pronunciation: "ah-DYOHS" },
    ],
    pronunciation: [
      "The letter H is silent in Spanish. Hola sounds like OH-lah.",
      "The letter D in días is pronounced softly.",
      "The letter ñ is not used in these greetings, but you will meet it in later lessons.",
    ],
    examples: [
      {
        spanish: "¡Hola! Buenos días.",
        english: "Hello! Good morning.",
      },
      {
        spanish: "Buenas tardes, señor.",
        english: "Good afternoon, sir.",
      },
      {
        spanish: "¡Adiós! Hasta mañana.",
        english: "Goodbye! See you tomorrow.",
      },
    ],
    practice: {
      question: "Which Spanish greeting means 'Good morning'?",
      options: ["Buenas noches", "Buenos días", "Adiós", "Hola"],
      correctAnswer: 1,
      explanation: "Buenos días means Good morning.",
    },
    quiz: [
      {
        question: "What does 'Hola' mean?",
        options: ["Goodbye", "Hello", "Good night", "Thank you"],
        correctAnswer: 1,
      },
      {
        question: "Which greeting means 'Good afternoon'?",
        options: ["Buenas tardes", "Buenos días", "Adiós", "Hasta luego"],
        correctAnswer: 0,
      },
      {
        question: "Which letter is silent in 'Hola'?",
        options: ["O", "L", "H", "A"],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: "es-a1-lesson-2",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-1",
    title: "Polite Expressions",
    durationMinutes: 8,
    explanation:
      "Polite expressions help you communicate respectfully. Learn how to say please, thank you and respond to common greetings.",
    vocabulary: [
      { word: "Por favor", translation: "Please", pronunciation: "por fah-VOR" },
      { word: "Gracias", translation: "Thank you", pronunciation: "GRAH-syahs" },
      { word: "De nada", translation: "You're welcome", pronunciation: "deh NAH-dah" },
      { word: "Perdón", translation: "Sorry / Excuse me", pronunciation: "per-DON" },
      { word: "¿Cómo estás?", translation: "How are you?", pronunciation: "KOH-moh es-TAHS" },
      { word: "Estoy bien", translation: "I am fine", pronunciation: "es-TOY byen" },
    ],
    pronunciation: [
      "The letter G in gracias has a strong sound before R.",
      "The accent in perdón shows which syllable receives emphasis.",
      "Spanish questions begin with an inverted question mark: ¿",
    ],
    examples: [
      { spanish: "Gracias por tu ayuda.", english: "Thank you for your help." },
      { spanish: "¿Cómo estás?", english: "How are you?" },
      { spanish: "Estoy bien, gracias.", english: "I am fine, thank you." },
    ],
    practice: {
      question: "How do you say 'Thank you' in Spanish?",
      options: ["Por favor", "De nada", "Gracias", "Perdón"],
      correctAnswer: 2,
      explanation: "Gracias means Thank you.",
    },
    quiz: [
      {
        question: "What does 'Por favor' mean?",
        options: ["Please", "Goodbye", "Hello", "Sorry"],
        correctAnswer: 0,
      },
      {
        question: "How do you say 'You're welcome'?",
        options: ["Gracias", "De nada", "Estoy bien", "Hola"],
        correctAnswer: 1,
      },
      {
        question: "What does '¿Cómo estás?' mean?",
        options: ["What is your name?", "How old are you?", "How are you?", "Where are you?"],
        correctAnswer: 2,
      },
    ],
  },

  // UNIT 2 — ALPHABET AND PRONUNCIATION
  {
    id: "es-a1-lesson-3",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-2",
    title: "The Spanish Alphabet",
    durationMinutes: 10,
    explanation:
      "Spanish uses 27 letters. Most letters have predictable sounds. Spanish also has the special letter Ñ. Listen carefully to vowel sounds because they are important for pronunciation.",
    vocabulary: [
      { word: "A", translation: "A", pronunciation: "ah" },
      { word: "E", translation: "E", pronunciation: "eh" },
      { word: "I", translation: "I", pronunciation: "ee" },
      { word: "O", translation: "O", pronunciation: "oh" },
      { word: "U", translation: "U", pronunciation: "oo" },
      { word: "Ñ", translation: "Eñe", pronunciation: "EH-nyeh" },
    ],
    pronunciation: [
      "A sounds like ah.",
      "E sounds like eh.",
      "I sounds like ee.",
      "O sounds like oh.",
      "U sounds like oo.",
      "Ñ sounds similar to the 'ny' sound in the English word canyon.",
    ],
    examples: [
      { spanish: "Amigo", english: "Friend" },
      { spanish: "Elefante", english: "Elephant" },
      { spanish: "Isla", english: "Island" },
      { spanish: "Oso", english: "Bear" },
      { spanish: "Uva", english: "Grape" },
      { spanish: "Niño", english: "Boy / Child" },
    ],
    practice: {
      question: "Which Spanish letter makes the 'ny' sound?",
      options: ["N", "LL", "Ñ", "J"],
      correctAnswer: 2,
      explanation: "Ñ is a separate Spanish letter and sounds like 'ny'.",
    },
    quiz: [
      {
        question: "How many letters are in the modern Spanish alphabet?",
        options: ["24", "26", "27", "29"],
        correctAnswer: 2,
      },
      {
        question: "Which vowel sounds like 'ee'?",
        options: ["A", "E", "I", "O"],
        correctAnswer: 2,
      },
      {
        question: "Which letter is called 'eñe'?",
        options: ["N", "Ñ", "J", "Y"],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: "es-a1-lesson-4",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-2",
    title: "Common Spanish Letter Sounds",
    durationMinutes: 10,
    explanation:
      "Some Spanish consonants sound different from their English equivalents. Learning these patterns will help you read Spanish words more confidently.",
    vocabulary: [
      { word: "J", translation: "Letter J", pronunciation: "A strong breathy sound" },
      { word: "H", translation: "Letter H", pronunciation: "Silent" },
      { word: "LL", translation: "Double L", pronunciation: "Often like 'y' in many regions" },
      { word: "CH", translation: "Letter combination", pronunciation: "Like 'ch' in chair" },
      { word: "R", translation: "Letter R", pronunciation: "A light tap in many words" },
    ],
    pronunciation: [
      "The Spanish J is pronounced with a breathy sound, similar to the sound in Scottish 'loch'.",
      "The letter H is silent.",
      "LL is often pronounced like the English Y in many Spanish-speaking regions.",
      "CH sounds like the CH in chair.",
      "Spanish R is usually tapped; RR is rolled.",
    ],
    examples: [
      { spanish: "Jugo", english: "Juice" },
      { spanish: "Hola", english: "Hello" },
      { spanish: "Lluvia", english: "Rain" },
      { spanish: "Chico", english: "Boy" },
      { spanish: "Perro", english: "Dog" },
    ],
    practice: {
      question: "How is the letter H pronounced in Spanish?",
      options: ["Like English H", "It is silent", "Like J", "Like CH"],
      correctAnswer: 1,
      explanation: "The Spanish H is silent, as in the word Hola.",
    },
    quiz: [
      {
        question: "Which Spanish letter is silent?",
        options: ["J", "R", "H", "L"],
        correctAnswer: 2,
      },
      {
        question: "What sound does CH make?",
        options: ["Like 'sh'", "Like 'ch' in chair", "Like 'th'", "It is silent"],
        correctAnswer: 1,
      },
      {
        question: "Which word means 'dog'?",
        options: ["Jugo", "Lluvia", "Perro", "Chico"],
        correctAnswer: 2,
      },
    ],
  },

  // UNIT 3 — NUMBERS 1–20
  {
    id: "es-a1-lesson-5",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-3",
    title: "Numbers 1–10",
    durationMinutes: 8,
    explanation:
      "Numbers are useful for counting, giving your age and understanding prices. Start by learning the numbers from one to ten.",
    vocabulary: [
      { word: "Uno", translation: "One", pronunciation: "OO-noh" },
      { word: "Dos", translation: "Two", pronunciation: "dohs" },
      { word: "Tres", translation: "Three", pronunciation: "trehs" },
      { word: "Cuatro", translation: "Four", pronunciation: "KWAH-troh" },
      { word: "Cinco", translation: "Five", pronunciation: "SEEN-koh" },
      { word: "Seis", translation: "Six", pronunciation: "says" },
      { word: "Siete", translation: "Seven", pronunciation: "SYEH-teh" },
      { word: "Ocho", translation: "Eight", pronunciation: "OH-choh" },
      { word: "Nueve", translation: "Nine", pronunciation: "NWEH-beh" },
      { word: "Diez", translation: "Ten", pronunciation: "dyehs" },
    ],
    pronunciation: [
      "In cuatro, the letters CUA make a 'kwa' sound.",
      "The Spanish V is often pronounced similarly to B.",
      "Practise saying the numbers aloud in order.",
    ],
    examples: [
      { spanish: "Uno, dos, tres.", english: "One, two, three." },
      { spanish: "Tengo cinco libros.", english: "I have five books." },
    ],
    practice: {
      question: "What is the Spanish word for eight?",
      options: ["Seis", "Siete", "Ocho", "Nueve"],
      correctAnswer: 2,
      explanation: "Ocho means eight.",
    },
    quiz: [
      {
        question: "What does 'Cinco' mean?",
        options: ["Four", "Five", "Six", "Seven"],
        correctAnswer: 1,
      },
      {
        question: "How do you say 'three'?",
        options: ["Dos", "Tres", "Cuatro", "Diez"],
        correctAnswer: 1,
      },
      {
        question: "What number is 'Nueve'?",
        options: ["Seven", "Eight", "Nine", "Ten"],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: "es-a1-lesson-6",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-3",
    title: "Numbers 11–20",
    durationMinutes: 8,
    explanation:
      "Now learn the numbers from eleven to twenty. These are useful when counting larger amounts or saying your age.",
    vocabulary: [
      { word: "Once", translation: "Eleven", pronunciation: "ON-seh" },
      { word: "Doce", translation: "Twelve", pronunciation: "DOH-seh" },
      { word: "Trece", translation: "Thirteen", pronunciation: "TREH-seh" },
      { word: "Catorce", translation: "Fourteen", pronunciation: "kah-TOR-seh" },
      { word: "Quince", translation: "Fifteen", pronunciation: "KEEN-seh" },
      { word: "Dieciséis", translation: "Sixteen", pronunciation: "dyeh-see-SAYS" },
      { word: "Diecisiete", translation: "Seventeen", pronunciation: "dyeh-see-SYEH-teh" },
      { word: "Dieciocho", translation: "Eighteen", pronunciation: "dyeh-see-OH-choh" },
      { word: "Diecinueve", translation: "Nineteen", pronunciation: "dyeh-see-NWEH-beh" },
      { word: "Veinte", translation: "Twenty", pronunciation: "BAYN-teh" },
    ],
    pronunciation: [
      "Notice that sixteen through nineteen begin with dieci-.",
      "Dieciséis has an accent on its final syllable.",
      "Veinte means twenty.",
    ],
    examples: [
      { spanish: "Tengo quince años.", english: "I am fifteen years old." },
      { spanish: "Hay veinte estudiantes.", english: "There are twenty students." },
    ],
    practice: {
      question: "Which number means fifteen?",
      options: ["Trece", "Catorce", "Quince", "Veinte"],
      correctAnswer: 2,
      explanation: "Quince means fifteen.",
    },
    quiz: [
      {
        question: "What does 'Doce' mean?",
        options: ["Eleven", "Twelve", "Thirteen", "Fourteen"],
        correctAnswer: 1,
      },
      {
        question: "Which word means nineteen?",
        options: ["Dieciséis", "Diecisiete", "Dieciocho", "Diecinueve"],
        correctAnswer: 3,
      },
      {
        question: "How do you say twenty?",
        options: ["Quince", "Diez", "Veinte", "Once"],
        correctAnswer: 2,
      },
    ],
  },

  // UNIT 4 — INTRODUCING YOURSELF
  {
    id: "es-a1-lesson-7",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-4",
    title: "What's Your Name?",
    durationMinutes: 10,
    explanation:
      "You can introduce yourself by saying your name. In Spanish, 'Me llamo...' means 'My name is...'. You can also ask someone else their name.",
    vocabulary: [
      { word: "Me llamo...", translation: "My name is...", pronunciation: "meh YAH-moh" },
      { word: "¿Cómo te llamas?", translation: "What is your name?", pronunciation: "KOH-moh teh YAH-mahs" },
      { word: "Mucho gusto", translation: "Nice to meet you", pronunciation: "MOO-choh GOOS-toh" },
      { word: "¿Y tú?", translation: "And you?", pronunciation: "ee TOO" },
      { word: "Soy...", translation: "I am...", pronunciation: "soy" },
    ],
    pronunciation: [
      "In llamo, LL is often pronounced like the English Y in many regions.",
      "The word gusto has a clear G sound.",
      "Soy is pronounced as one syllable.",
    ],
    examples: [
      { spanish: "Hola, me llamo Ana.", english: "Hello, my name is Ana." },
      { spanish: "¿Cómo te llamas?", english: "What is your name?" },
      { spanish: "Mucho gusto.", english: "Nice to meet you." },
    ],
    practice: {
      question: "Which phrase means 'My name is...'?",
      options: ["Mucho gusto", "Me llamo...", "¿Y tú?", "Gracias"],
      correctAnswer: 1,
      explanation: "Me llamo... is used to say your name.",
    },
    quiz: [
      {
        question: "What does 'Me llamo Ana' mean?",
        options: ["I am happy", "My name is Ana", "Goodbye Ana", "Thank you Ana"],
        correctAnswer: 1,
      },
      {
        question: "How do you ask 'What is your name?'",
        options: ["¿Cómo te llamas?", "¿Cómo estás?", "¿Cuántos años tienes?", "¿De dónde eres?"],
        correctAnswer: 0,
      },
      {
        question: "What does 'Mucho gusto' mean?",
        options: ["Good morning", "See you later", "Nice to meet you", "I am fine"],
        correctAnswer: 2,
      },
    ],
  },
  {
    id: "es-a1-lesson-8",
    courseId: SPANISH_A1_COURSE.id,
    unitId: "es-a1-unit-4",
    title: "Age and Nationality",
    durationMinutes: 10,
    explanation:
      "In Spanish, you use tener (to have) when talking about age. To describe your nationality, you can use soy (I am). Nationality words change depending on gender in some cases.",
    vocabulary: [
      { word: "¿Cuántos años tienes?", translation: "How old are you?", pronunciation: "KWAN-tohs AH-nyohs TYEH-nehs" },
      { word: "Tengo ... años", translation: "I am ... years old", pronunciation: "TEN-goh ... AH-nyohs" },
      { word: "¿De dónde eres?", translation: "Where are you from?", pronunciation: "deh DON-deh EH-rehs" },
      { word: "Soy de...", translation: "I am from...", pronunciation: "soy deh" },
      { word: "Soy etíope", translation: "I am Ethiopian", pronunciation: "soy eh-tee-OH-peh" },
      { word: "Soy estudiante", translation: "I am a student", pronunciation: "soy es-too-DYAN-teh" },
    ],
    pronunciation: [
      "The letter Ñ in años sounds like 'ny'.",
      "Tienes is pronounced with three syllables: TYE-nes.",
      "Soy is used to describe who you are or where you are from.",
    ],
    examples: [
      { spanish: "Tengo quince años.", english: "I am fifteen years old." },
      { spanish: "Soy de Etiopía.", english: "I am from Ethiopia." },
      { spanish: "Soy estudiante.", english: "I am a student." },
    ],
    practice: {
      question: "How do you say 'I am fifteen years old'?",
      options: [
        "Soy quince años",
        "Tengo quince años",
        "Me llamo quince",
        "Estoy quince años",
      ],
      correctAnswer: 1,
      explanation: "Spanish uses tengo (I have) when saying your age.",
    },
    quiz: [
      {
        question: "What does '¿De dónde eres?' mean?",
        options: ["What is your name?", "How old are you?", "Where are you from?", "How are you?"],
        correctAnswer: 2,
      },
      {
        question: "Which phrase means 'I am a student'?",
        options: ["Soy estudiante", "Tengo estudiante", "Me llamo estudiante", "Estoy estudiante"],
        correctAnswer: 0,
      },
      {
        question: "How do you correctly say 'I am fifteen years old'?",
        options: [
          "Soy quince años",
          "Tengo quince años",
          "Estoy quince años",
          "Me llamo quince años",
        ],
        correctAnswer: 1,
      },
    ],
  },
];

export function getSpanishA1Lesson(lessonId) {
  return SPANISH_A1_LESSONS.find((lesson) => lesson.id === lessonId) || null;
}

export function getSpanishA1Unit(unitId) {
  return SPANISH_A1_COURSE.units.find((unit) => unit.id === unitId) || null;
}

export function getSpanishA1LessonsForUnit(unitId) {
  const unit = getSpanishA1Unit(unitId);

  if (!unit) return [];

  return unit.lessonIds
    .map((lessonId) => getSpanishA1Lesson(lessonId))
    .filter(Boolean);
}
