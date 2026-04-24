const path = require('path');
const Database = require('better-sqlite3');

// Same path resolution as db.js — always reliable
const DB_PATH = path.join(__dirname, 'learning.db');
const db = new Database(DB_PATH);

// Check Node version before proceeding
const [major] = process.versions.node.split('.').map(Number);
if (major < 18) {
  console.error('ERROR: Node.js v18+ is required. Current version: ' + process.version);
  process.exit(1);
}

db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    difficulty INTEGER NOT NULL,
    question TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer TEXT NOT NULL
  );
`);

// The new seed questions
const allQuestions = {
  'Math': [
    // ── MATH EASY ──
    { difficulty:1, question:'What is 15 + 27?', option_a:'42', option_b:'41', option_c:'43', option_d:'40', correct_answer:'A' },
    { difficulty:1, question:'What is 8 × 7?', option_a:'54', option_b:'56', option_c:'58', option_d:'52', correct_answer:'B' },
    { difficulty:1, question:'What is 100 ÷ 4?', option_a:'20', option_b:'25', option_c:'30', option_d:'15', correct_answer:'B' },
    { difficulty:1, question:'What is the value of 3²?', option_a:'6', option_b:'8', option_c:'9', option_d:'12', correct_answer:'C' },
    { difficulty:1, question:'What is 50% of 80?', option_a:'30', option_b:'40', option_c:'45', option_d:'35', correct_answer:'B' },
    { difficulty:1, question:'What is the perimeter of a square with side 5?', option_a:'20', option_b:'25', option_c:'15', option_d:'10', correct_answer:'A' },
    { difficulty:1, question:'What is 12 × 12?', option_a:'124', option_b:'144', option_c:'132', option_d:'148', correct_answer:'B' },
    // ── MATH MEDIUM ──
    { difficulty:2, question:'Solve for x: 3x + 9 = 24', option_a:'5', option_b:'6', option_c:'7', option_d:'4', correct_answer:'A' },
    { difficulty:2, question:'What is 15% of 240?', option_a:'36', option_b:'30', option_c:'34', option_d:'38', correct_answer:'A' },
    { difficulty:2, question:'Area of a circle with radius 5? (π ≈ 3.14)', option_a:'78.5', option_b:'31.4', option_c:'25', option_d:'62.8', correct_answer:'A' },
    { difficulty:2, question:'What is the slope of the line y = 3x + 2?', option_a:'2', option_b:'3', option_c:'5', option_d:'1', correct_answer:'B' },
    { difficulty:2, question:'What is the LCM of 4 and 6?', option_a:'12', option_b:'24', option_c:'8', option_d:'16', correct_answer:'A' },
    { difficulty:2, question:'If f(x) = x² + 1, what is f(3)?', option_a:'7', option_b:'10', option_c:'9', option_d:'8', correct_answer:'B' },
    { difficulty:2, question:'Simplify: (2x³)(3x²)', option_a:'5x⁵', option_b:'6x⁵', option_c:'6x⁶', option_d:'5x⁶', correct_answer:'B' },
    // ── MATH HARD ──
    { difficulty:3, question:'What is log₂(64)?', option_a:'6', option_b:'8', option_c:'5', option_d:'7', correct_answer:'A' },
    { difficulty:3, question:'Integrate x² dx from 0 to 3', option_a:'9', option_b:'27', option_c:'3', option_d:'6', correct_answer:'A' },
    { difficulty:3, question:'What are the roots of x² - 5x + 6 = 0?', option_a:'2 and 3', option_b:'1 and 6', option_c:'-2 and -3', option_d:'3 and 4', correct_answer:'A' },
    { difficulty:3, question:'What is the determinant of [[2,3],[1,4]]?', option_a:'5', option_b:'11', option_c:'8', option_d:'6', correct_answer:'A' },
    { difficulty:3, question:'What is the derivative of sin(x)?', option_a:'-cos(x)', option_b:'cos(x)', option_c:'tan(x)', option_d:'-sin(x)', correct_answer:'B' },
    { difficulty:3, question:'Sum of infinite geometric series: a=2, r=0.5?', option_a:'4', option_b:'2', option_c:'8', option_d:'6', correct_answer:'A' },
    { difficulty:3, question:'How many ways to arrange 5 distinct books on a shelf?', option_a:'25', option_b:'120', option_c:'60', option_d:'100', correct_answer:'B' },
  ],
  'Science': [
    // ── SCIENCE EASY ──
    { difficulty:1, question:'What planet is closest to the Sun?', option_a:'Venus', option_b:'Earth', option_c:'Mercury', option_d:'Mars', correct_answer:'C' },
    { difficulty:1, question:'What gas do plants absorb during photosynthesis?', option_a:'Oxygen', option_b:'Nitrogen', option_c:'Carbon Dioxide', option_d:'Hydrogen', correct_answer:'C' },
    { difficulty:1, question:'What is the chemical symbol for water?', option_a:'WA', option_b:'H₂O', option_c:'HO', option_d:'W', correct_answer:'B' },
    { difficulty:1, question:'What is the powerhouse of the cell?', option_a:'Nucleus', option_b:'Ribosome', option_c:'Mitochondria', option_d:'Golgi Body', correct_answer:'C' },
    { difficulty:1, question:'How many bones are in the adult human body?', option_a:'196', option_b:'206', option_c:'216', option_d:'186', correct_answer:'B' },
    { difficulty:1, question:'What force keeps planets in orbit around the Sun?', option_a:'Magnetism', option_b:'Friction', option_c:'Gravity', option_d:'Electricity', correct_answer:'C' },
    { difficulty:1, question:'What is the speed of light (approx.) in km/s?', option_a:'150,000', option_b:'300,000', option_c:'450,000', option_d:'100,000', correct_answer:'B' },
    // ── SCIENCE MEDIUM ──
    { difficulty:2, question:'What is Newton\'s Second Law of Motion?', option_a:'F = ma', option_b:'E = mc²', option_c:'v = u + at', option_d:'P = mv', correct_answer:'A' },
    { difficulty:2, question:'What is the atomic number of Carbon?', option_a:'8', option_b:'6', option_c:'12', option_d:'4', correct_answer:'B' },
    { difficulty:2, question:'What type of bond shares electrons between atoms?', option_a:'Ionic', option_b:'Metallic', option_c:'Covalent', option_d:'Hydrogen', correct_answer:'C' },
    { difficulty:2, question:'What is the pH of a neutral solution?', option_a:'0', option_b:'14', option_c:'7', option_d:'5', correct_answer:'C' },
    { difficulty:2, question:'What organelle contains DNA in eukaryotic cells?', option_a:'Mitochondria', option_b:'Nucleus', option_c:'Ribosome', option_d:'Vacuole', correct_answer:'B' },
    { difficulty:2, question:'What wave property determines the pitch of a sound?', option_a:'Amplitude', option_b:'Speed', option_c:'Frequency', option_d:'Wavelength', correct_answer:'C' },
    { difficulty:2, question:'What is Ohm\'s Law?', option_a:'V = IR', option_b:'P = IV', option_c:'E = mc²', option_d:'F = qE', correct_answer:'A' },
    // ── SCIENCE HARD ──
    { difficulty:3, question:'What is the Heisenberg Uncertainty Principle?', option_a:'Energy is conserved', option_b:'Position and momentum cannot both be precisely known', option_c:'Wave-particle duality', option_d:'Mass increases with velocity', correct_answer:'B' },
    { difficulty:3, question:'What is the half-life process in radioactive decay?', option_a:'Time for all atoms to decay', option_b:'Time for half the atoms to decay', option_c:'Rate of energy emission', option_d:'Speed of neutron release', correct_answer:'B' },
    { difficulty:3, question:'Which equation represents Einstein\'s mass-energy equivalence?', option_a:'F = ma', option_b:'E = hf', option_c:'E = mc²', option_d:'PV = nRT', correct_answer:'C' },
    { difficulty:3, question:'What is CRISPR primarily used for?', option_a:'Protein synthesis', option_b:'Gene editing', option_c:'Cell division', option_d:'DNA replication', correct_answer:'B' },
    { difficulty:3, question:'What quantum number describes the shape of an orbital?', option_a:'Principal (n)', option_b:'Azimuthal (l)', option_c:'Magnetic (ml)', option_d:'Spin (ms)', correct_answer:'B' },
    { difficulty:3, question:'What law relates pressure and volume of a gas at constant temperature?', option_a:'Charles\'s Law', option_b:'Avogadro\'s Law', option_c:'Boyle\'s Law', option_d:'Gay-Lussac\'s Law', correct_answer:'C' },
    { difficulty:3, question:'In which process does a solid turn directly into gas?', option_a:'Evaporation', option_b:'Condensation', option_c:'Sublimation', option_d:'Deposition', correct_answer:'C' },
  ],
  'History': [
    // ── HISTORY EASY ──
    { difficulty:1, question:'In which year did World War II end?', option_a:'1943', option_b:'1944', option_c:'1945', option_d:'1946', correct_answer:'C' },
    { difficulty:1, question:'Who was the first President of the United States?', option_a:'John Adams', option_b:'George Washington', option_c:'Thomas Jefferson', option_d:'Benjamin Franklin', correct_answer:'B' },
    { difficulty:1, question:'Which ancient wonder was located in Egypt?', option_a:'Colossus of Rhodes', option_b:'Hanging Gardens', option_c:'Great Pyramid of Giza', option_d:'Lighthouse of Alexandria', correct_answer:'C' },
    { difficulty:1, question:'What year did the Berlin Wall fall?', option_a:'1987', option_b:'1991', option_c:'1989', option_d:'1985', correct_answer:'C' },
    { difficulty:1, question:'Which empire was ruled by Julius Caesar?', option_a:'Greek', option_b:'Ottoman', option_c:'Roman', option_d:'Byzantine', correct_answer:'C' },
    { difficulty:1, question:'In which country did the Industrial Revolution begin?', option_a:'France', option_b:'Germany', option_c:'United States', option_d:'Britain', correct_answer:'D' },
    { difficulty:1, question:'Who wrote the Declaration of Independence?', option_a:'George Washington', option_b:'Benjamin Franklin', option_c:'Thomas Jefferson', option_d:'John Adams', correct_answer:'C' },
    // ── HISTORY MEDIUM ──
    { difficulty:2, question:'What was the name of the ship that sank in 1912?', option_a:'Lusitania', option_b:'Titanic', option_c:'Britannic', option_d:'Olympic', correct_answer:'B' },
    { difficulty:2, question:'The Treaty of Versailles ended which war?', option_a:'World War II', option_b:'The Crimean War', option_c:'World War I', option_d:'The Napoleonic Wars', correct_answer:'C' },
    { difficulty:2, question:'Who led the Cuban Revolution?', option_a:'Che Guevara', option_b:'Fulgencio Batista', option_c:'Fidel Castro', option_d:'Hugo Chavez', correct_answer:'C' },
    { difficulty:2, question:'What year did India gain independence from Britain?', option_a:'1945', option_b:'1947', option_c:'1950', option_d:'1942', correct_answer:'B' },
    { difficulty:2, question:'Which civilization built Machu Picchu?', option_a:'Aztec', option_b:'Mayan', option_c:'Inca', option_d:'Olmec', correct_answer:'C' },
    { difficulty:2, question:'The Cold War was primarily between which two nations?', option_a:'USA and China', option_b:'USA and USSR', option_c:'UK and USSR', option_d:'USA and Germany', correct_answer:'B' },
    { difficulty:2, question:'What document did Magna Carta inspire?', option_a:'The Communist Manifesto', option_b:'The US Constitution', option_c:'The UN Charter', option_d:'The Bill of Rights', correct_answer:'D' },
    // ── HISTORY HARD ──
    { difficulty:3, question:'The Peloponnesian War was fought between which city-states?', option_a:'Rome and Carthage', option_b:'Athens and Sparta', option_c:'Thebes and Corinth', option_d:'Macedon and Persia', correct_answer:'B' },
    { difficulty:3, question:'What was the primary cause of the Thirty Years War (1618–1648)?', option_a:'Colonial competition', option_b:'Religious and political conflict in the Holy Roman Empire', option_c:'Ottoman expansion into Europe', option_d:'The succession of the Spanish throne', correct_answer:'B' },
    { difficulty:3, question:'The Sykes-Picot Agreement (1916) divided which region?', option_a:'Africa', option_b:'South Asia', option_c:'The Middle East', option_d:'Eastern Europe', correct_answer:'C' },
    { difficulty:3, question:'Which philosopher\'s ideas most influenced the French Revolution?', option_a:'Hobbes', option_b:'Locke', option_c:'Rousseau', option_d:'Kant', correct_answer:'C' },
    { difficulty:3, question:'The Meiji Restoration (1868) modernized which nation?', option_a:'China', option_b:'Korea', option_c:'Japan', option_d:'Vietnam', correct_answer:'C' },
    { difficulty:3, question:'What was the significance of the Battle of Plassey (1757)?', option_a:'French control of India', option_b:'British colonial dominance in India established', option_c:'Mughal Empire expanded', option_d:'Dutch trading rights secured', correct_answer:'B' },
    { difficulty:3, question:'The Bretton Woods system (1944) established what?', option_a:'The United Nations', option_b:'NATO alliance', option_c:'International monetary system with USD as reserve currency', option_d:'The Marshall Plan', correct_answer:'C' },
  ],
  'General Knowledge': [
    // ── GENERAL KNOWLEDGE EASY ──
    { difficulty:1, question:'What is the capital of France?', option_a:'Berlin', option_b:'Madrid', option_c:'Paris', option_d:'Rome', correct_answer:'C' },
    { difficulty:1, question:'How many continents are there on Earth?', option_a:'5', option_b:'6', option_c:'7', option_d:'8', correct_answer:'C' },
    { difficulty:1, question:'What is the largest ocean on Earth?', option_a:'Atlantic', option_b:'Indian', option_c:'Arctic', option_d:'Pacific', correct_answer:'D' },
    { difficulty:1, question:'Which animal is known as the King of the Jungle?', option_a:'Tiger', option_b:'Lion', option_c:'Elephant', option_d:'Leopard', correct_answer:'B' },
    { difficulty:1, question:'How many days are in a leap year?', option_a:'365', option_b:'366', option_c:'367', option_d:'364', correct_answer:'B' },
    { difficulty:1, question:'What is the largest planet in our solar system?', option_a:'Saturn', option_b:'Neptune', option_c:'Jupiter', option_d:'Uranus', correct_answer:'C' },
    { difficulty:1, question:'Which country has the largest population?', option_a:'USA', option_b:'India', option_c:'China', option_d:'Russia', correct_answer:'B' },
    // ── GENERAL KNOWLEDGE MEDIUM ──
    { difficulty:2, question:'What is the currency of Japan?', option_a:'Yuan', option_b:'Won', option_c:'Yen', option_d:'Ringgit', correct_answer:'C' },
    { difficulty:2, question:'Which is the longest river in the world?', option_a:'Amazon', option_b:'Yangtze', option_c:'Mississippi', option_d:'Nile', correct_answer:'D' },
    { difficulty:2, question:'How many bones does an adult shark have?', option_a:'200', option_b:'0', option_c:'100', option_d:'50', correct_answer:'B' },
    { difficulty:2, question:'What is the smallest country in the world?', option_a:'Monaco', option_b:'Nauru', option_c:'Vatican City', option_d:'San Marino', correct_answer:'C' },
    { difficulty:2, question:'Which planet is known as the Red Planet?', option_a:'Venus', option_b:'Mars', option_c:'Jupiter', option_d:'Mercury', correct_answer:'B' },
    { difficulty:2, question:'What is the hardest natural substance on Earth?', option_a:'Gold', option_b:'Iron', option_c:'Diamond', option_d:'Platinum', correct_answer:'C' },
    { difficulty:2, question:'In which year were the first modern Olympics held?', option_a:'1892', option_b:'1896', option_c:'1900', option_d:'1888', correct_answer:'B' },
    // ── GENERAL KNOWLEDGE HARD ──
    { difficulty:3, question:'What is the Gini coefficient used to measure?', option_a:'GDP growth', option_b:'Income inequality', option_c:'Inflation rate', option_d:'Trade deficit', correct_answer:'B' },
    { difficulty:3, question:'Which element has the highest melting point?', option_a:'Iron', option_b:'Platinum', option_c:'Tungsten', option_d:'Carbon', correct_answer:'C' },
    { difficulty:3, question:'What is the term for a group of crows?', option_a:'Flock', option_b:'Pack', option_c:'Murder', option_d:'Colony', correct_answer:'C' },
    { difficulty:3, question:'The Strait of Malacca connects which two bodies of water?', option_a:'Red Sea and Arabian Sea', option_b:'Indian Ocean and South China Sea', option_c:'Pacific and Indian Ocean', option_d:'Java Sea and Bay of Bengal', correct_answer:'B' },
    { difficulty:3, question:'Which country is the world\'s largest producer of coffee?', option_a:'Colombia', option_b:'Vietnam', option_c:'Ethiopia', option_d:'Brazil', correct_answer:'D' },
    { difficulty:3, question:'What is the Dunning-Kruger effect?', option_a:'A memory disorder', option_b:'Cognitive bias where low-ability people overestimate competence', option_c:'A learning technique', option_d:'A social anxiety disorder', correct_answer:'B' },
    { difficulty:3, question:'Which ancient civilization invented the concept of zero?', option_a:'Egyptian', option_b:'Greek', option_c:'Indian', option_d:'Chinese', correct_answer:'C' },
  ],
  'General Science': [
    // ── GENERAL SCIENCE EASY ──
    { difficulty:1, question:'What is the chemical symbol for Gold?', option_a:'Go', option_b:'Gd', option_c:'Au', option_d:'Ag', correct_answer:'C' },
    { difficulty:1, question:'What type of energy does the Sun produce?', option_a:'Chemical', option_b:'Nuclear', option_c:'Mechanical', option_d:'Electrical', correct_answer:'B' },
    { difficulty:1, question:'What is the boiling point of water in Celsius?', option_a:'90', option_b:'95', option_c:'100', option_d:'110', correct_answer:'C' },
    { difficulty:1, question:'Which organ pumps blood through the human body?', option_a:'Liver', option_b:'Lungs', option_c:'Kidney', option_d:'Heart', correct_answer:'D' },
    { difficulty:1, question:'What is the basic unit of life?', option_a:'Tissue', option_b:'Organ', option_c:'Cell', option_d:'Molecule', correct_answer:'C' },
    { difficulty:1, question:'Which gas makes up most of Earth\'s atmosphere?', option_a:'Oxygen', option_b:'Carbon Dioxide', option_c:'Nitrogen', option_d:'Hydrogen', correct_answer:'C' },
    { difficulty:1, question:'What is the process by which water turns into vapor?', option_a:'Condensation', option_b:'Precipitation', option_c:'Evaporation', option_d:'Transpiration', correct_answer:'C' },
    // ── GENERAL SCIENCE MEDIUM ──
    { difficulty:2, question:'What is the SI unit of electric current?', option_a:'Volt', option_b:'Watt', option_c:'Ohm', option_d:'Ampere', correct_answer:'D' },
    { difficulty:2, question:'What is the process of splitting an atomic nucleus called?', option_a:'Fusion', option_b:'Fission', option_c:'Fission', option_d:'Decay', correct_answer:'B' },
    { difficulty:2, question:'What type of rock is formed from cooled lava?', option_a:'Sedimentary', option_b:'Metamorphic', option_c:'Igneous', option_d:'Composite', correct_answer:'C' },
    { difficulty:2, question:'What is the powerhouse of the cell?', option_a:'Nucleus', option_b:'Ribosome', option_c:'Mitochondria', option_d:'Golgi apparatus', correct_answer:'C' },
    { difficulty:2, question:'How many chambers does the human heart have?', option_a:'2', option_b:'3', option_c:'4', option_d:'5', correct_answer:'C' },
    { difficulty:2, question:'What phenomenon explains why the sky is blue?', option_a:'Reflection', option_b:'Refraction', option_c:'Rayleigh Scattering', option_d:'Diffraction', correct_answer:'C' },
    { difficulty:2, question:'What is the most abundant element in the universe?', option_a:'Helium', option_b:'Oxygen', option_c:'Carbon', option_d:'Hydrogen', correct_answer:'D' },
    // ── GENERAL SCIENCE HARD ──
    { difficulty:3, question:'What does the Hardy-Weinberg principle describe?', option_a:'Evolution rate', option_b:'Genetic equilibrium in a population', option_c:'Mutation frequency', option_d:'Natural selection pressure', correct_answer:'B' },
    { difficulty:3, question:'What is the Chandrasekhar limit?', option_a:'Speed of light limit', option_b:'Maximum mass of a white dwarf star', option_c:'Minimum black hole size', option_d:'Temperature of stellar fusion', correct_answer:'B' },
    { difficulty:3, question:'What quantum mechanical principle states that the exact position and momentum of a particle cannot both be known?', option_a:'Pauli Exclusion', option_b:'Superposition', option_c:'Heisenberg Uncertainty', option_d:'Wave-particle duality', correct_answer:'C' },
    { difficulty:3, question:'Which type of bond involves the complete transfer of electrons?', option_a:'Covalent', option_b:'Metallic', option_c:'Ionic', option_d:'Hydrogen', correct_answer:'C' },
    { difficulty:3, question:'What is the name for the phenomenon where certain materials conduct electricity with zero resistance at low temperatures?', option_a:'Ferromagnetism', option_b:'Superconductivity', option_c:'Piezoelectricity', option_d:'Thermoelectricity', correct_answer:'B' },
    { difficulty:3, question:'What is apoptosis?', option_a:'Cell mutation', option_b:'Programmed cell death', option_c:'Cell reproduction', option_d:'Protein synthesis', correct_answer:'B' },
    { difficulty:3, question:'In which layer of the atmosphere do most weather phenomena occur?', option_a:'Stratosphere', option_b:'Mesosphere', option_c:'Thermosphere', option_d:'Troposphere', correct_answer:'D' },
  ],
  'English': [
    // ── ENGLISH EASY ──
    { difficulty:1, question:'What is the plural of \'child\'? ', option_a:'Childs', option_b:'Childes', option_c:'Children', option_d:'Childrens', correct_answer:'C' },
    { difficulty:1, question:'Which word is a synonym for \'happy\'? ', option_a:'Sad', option_b:'Angry', option_c:'Joyful', option_d:'Tired', correct_answer:'C' },
    { difficulty:1, question:'What punctuation ends a question?', option_a:'Period', option_b:'Comma', option_c:'Exclamation', option_d:'Question mark', correct_answer:'D' },
    { difficulty:1, question:'Identify the noun: "The dog runs fast."', option_a:'runs', option_b:'fast', option_c:'The', option_d:'dog', correct_answer:'D' },
    { difficulty:1, question:'What is the past tense of \'run\'? ', option_a:'Runned', option_b:'Ran', option_c:'Runs', option_d:'Running', correct_answer:'B' },
    { difficulty:1, question:'Which word is an antonym of \'ancient\'? ', option_a:'Old', option_b:'Historic', option_c:'Modern', option_d:'Classic', correct_answer:'C' },
    { difficulty:1, question:'What type of word describes a verb?', option_a:'Noun', option_b:'Adjective', option_c:'Pronoun', option_d:'Adverb', correct_answer:'D' },
    // ── ENGLISH MEDIUM ──
    { difficulty:2, question:'Identify the figure of speech: "The wind whispered through the trees."', option_a:'Simile', option_b:'Metaphor', option_c:'Personification', option_d:'Hyperbole', correct_answer:'C' },
    { difficulty:2, question:'Which sentence is grammatically correct?', option_a:'Him and I went', option_b:'He and me went', option_c:'Him and me went', option_d:'He and I went', correct_answer:'D' },
    { difficulty:2, question:'What does the prefix \'mis-\' mean?', option_a:'Again', option_b:'Before', option_c:'Wrongly', option_d:'Against', correct_answer:'C' },
    { difficulty:2, question:'Identify the type of clause: "Although it was raining, we went outside."', option_a:'Noun clause', option_b:'Relative clause', option_c:'Adverbial clause', option_d:'Main clause', correct_answer:'C' },
    { difficulty:2, question:'What literary device is used in "Peter Piper picked a peck of pickled peppers"?', option_a:'Assonance', option_b:'Alliteration', option_c:'Rhyme', option_d:'Onomatopoeia', correct_answer:'B' },
    { difficulty:2, question:'Which word correctly completes: "Neither the students nor the teacher ___ ready."', option_a:'were', option_b:'are', option_c:'is', option_d:'been', correct_answer:'C' },
    { difficulty:2, question:'What is the term for a word that sounds like its meaning?', option_a:'Metaphor', option_b:'Simile', option_c:'Onomatopoeia', option_d:'Alliteration', correct_answer:'C' },
    // ── ENGLISH HARD ──
    { difficulty:3, question:'In "Hamlet", what literary device is "To be or not to be"?', option_a:'Metaphor', option_b:'Soliloquy', option_c:'Aside', option_d:'Monologue', correct_answer:'B' },
    { difficulty:3, question:'What is the subjunctive mood used to express?', option_a:'Certainty', option_b:'Commands only', option_c:'Hypothetical or wishful situations', option_d:'Past actions', correct_answer:'C' },
    { difficulty:3, question:'Identify the error: "The data shows a clear trend."', option_a:'No error', option_b:'Should be \'datum shows\'', option_c:'Should be \'data show\'', option_d:'Should be \'datas show\'', correct_answer:'C' },
    { difficulty:3, question:'What is a "synecdoche"?', option_a:'Extended metaphor', option_b:'Part represents the whole', option_c:'Contradictory statement', option_d:'Understatement', correct_answer:'B' },
    { difficulty:3, question:'Which work introduced the term "Catch-22"?', option_a:'1984', option_b:'Brave New World', option_c:'Slaughterhouse-Five', option_d:'Catch-22 by Joseph Heller', correct_answer:'D' },
    { difficulty:3, question:'What is the term for the repetition of vowel sounds in nearby words?', option_a:'Alliteration', option_b:'Consonance', option_c:'Assonance', option_d:'Rhyme', correct_answer:'C' },
    { difficulty:3, question:'What does "dramatic irony" mean?', option_a:'Actor forgets lines', option_b:'Audience knows something characters don\'t', option_c:'Sad ending', option_d:'Exaggerated acting', correct_answer:'B' },
  ],
  'Hindi': [
    // ── HINDI EASY ──
    { difficulty:1, question:'How many letters are in the Hindi alphabet (Varnamala)?', option_a:'48', option_b:'52', option_c:'46', option_d:'50', correct_answer:'B' },
    { difficulty:1, question:'Who is known as the father of modern Hindi literature?', option_a:'Kabir', option_b:'Tulsidas', option_c:'Bharatendu Harishchandra', option_d:'Premchand', correct_answer:'C' },
    { difficulty:1, question:'Which script is used to write Hindi?', option_a:'Gurmukhi', option_b:'Devanagari', option_c:'Bengali', option_d:'Tamil', correct_answer:'B' },
    { difficulty:1, question:'What is the Hindi word for \'sky\'? ', option_a:'Paani', option_b:'Aakash', option_c:'Dharti', option_d:'Agni', correct_answer:'B' },
    { difficulty:1, question:'Who wrote the epic "Ramcharitmanas"?', option_a:'Valmiki', option_b:'Kabir', option_c:'Tulsidas', option_d:'Surdas', correct_answer:'C' },
    { difficulty:1, question:'Hindi is the official language of how many Indian states?', option_a:'8', option_b:'10', option_c:'9', option_d:'11', correct_answer:'C' },
    { difficulty:1, question:'What is the Hindi word for \'water\'? ', option_a:'Aakash', option_b:'Agni', option_c:'Vayu', option_d:'Paani', correct_answer:'D' },
    // ── HINDI MEDIUM ──
    { difficulty:2, question:'What literary movement did Premchand lead in Hindi fiction?', option_a:'Romanticism', option_b:'Progressivism', option_c:'Realism', option_d:'Modernism', correct_answer:'C' },
    { difficulty:2, question:'Which Hindi poet wrote "Madhushala"?', option_a:'Ramdhari Singh Dinkar', option_b:'Sumitranandan Pant', option_c:'Harivansh Rai Bachchan', option_d:'Mahadevi Varma', correct_answer:'C' },
    { difficulty:2, question:'What is a "Doha" in Hindi poetry?', option_a:'A four-line verse', option_b:'A two-line rhyming couplet', option_c:'An epic poem', option_d:'A song form', correct_answer:'B' },
    { difficulty:2, question:'Who among these is a "Chhayavaad" poet?', option_a:'Kabir', option_b:'Tulsidas', option_c:'Sumitranandan Pant', option_d:'Premchand', correct_answer:'C' },
    { difficulty:2, question:'What is the meaning of "Sandhi" in Hindi grammar?', option_a:'Word formation', option_b:'Joining of sounds', option_c:'Sentence structure', option_d:'Verb conjugation', correct_answer:'B' },
    { difficulty:2, question:'Which novel is considered Premchand\'s masterpiece?', option_a:'Gaban', option_b:'Seva Sadan', option_c:'Godan', option_d:'Nirmala', correct_answer:'C' },
    { difficulty:2, question:'What does "Tatpurush Samas" refer to?', option_a:'Rhyme scheme', option_b:'A type of compound word', option_c:'Verb tense', option_d:'Poetic meter', correct_answer:'B' },
    // ── HINDI HARD ──
    { difficulty:3, question:'Which Hindi work is considered the first modern Hindi novel?', option_a:'Godan', option_b:'Pariksha Guru', option_c:'Chandrakanta', option_d:'Seva Sadan', correct_answer:'B' },
    { difficulty:3, question:'What is "Veer Ras" in Hindi poetry?', option_a:'Romantic sentiment', option_b:'Heroic sentiment', option_c:'Compassionate mood', option_d:'Comic mood', correct_answer:'B' },
    { difficulty:3, question:'The "Nayi Kavita" movement in Hindi emerged in which decade?', option_a:'1930s', option_b:'1940s', option_c:'1950s', option_d:'1960s', correct_answer:'C' },
    { difficulty:3, question:'Who translated "Ramcharitmanas" into English as "The Holy Lake of the Acts of Rama"?', option_a:'Grierson', option_b:'W. Douglas Hill', option_c:'Monier-Williams', option_d:'F.S. Growse', correct_answer:'B' },
    { difficulty:3, question:'Which grammatical case in Hindi is marked by "ne"?', option_a:'Accusative', option_b:'Dative', option_c:'Ergative', option_d:'Genitive', correct_answer:'C' },
    { difficulty:3, question:'What literary term describes Kabir\'s verses that are mystical and use everyday language?', option_a:'Savayya', option_b:'Chaupai', option_c:'Ulatabamsi', option_d:'Sakhis', correct_answer:'C' },
    { difficulty:3, question:'Who founded the "Nayi Kahani" movement in Hindi short stories?', option_a:'Yashpal', option_b:'Mohan Rakesh', option_c:'Rajendra Yadav', option_d:'All three together', correct_answer:'D' },
  ],
};

const insert = db.prepare(`
  INSERT INTO questions (subject, difficulty, question, option_a, option_b, option_c, option_d, correct_answer)
  VALUES (@subject, @difficulty, @question, @option_a, @option_b, @option_c, @option_d, @correct_answer)
`);

let seededCount = 0;

const insertMany = db.transaction((qs) => {
  for (const q of qs) insert.run(q);
});

for (const [subject, qs] of Object.entries(allQuestions)) {
  const count = db.prepare('SELECT COUNT(*) as c FROM questions WHERE subject = ?').get(subject).c;
  if (count === 0) {
    const formattedQs = qs.map(q => ({ ...q, subject }));
    insertMany(formattedQs);
    seededCount += formattedQs.length;
  } else {
    console.log(`Subject '${subject}' already seeded. Skipping.`);
  }
}

if (seededCount > 0) {
  console.log(`✅ Seeded ${seededCount} new questions successfully.`);
} else {
  console.log('No new questions were seeded.');
}
