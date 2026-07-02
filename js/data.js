// Estruturas gramaticais trabalhadas na atividade, na ordem "canônica"
// (a ordem exibida ao aluno é sorteada a cada sessão em app.js).
export const STRUCTURES = [
  { id: 'simple_present', label: 'Simple Present' },
  { id: 'present_continuous', label: 'Present Continuous' },
  { id: 'simple_past', label: 'Simple Past' },
  { id: 'past_continuous', label: 'Past Continuous' },
  { id: 'future_will', label: 'Future (will)' },
  { id: 'future_going_to', label: 'Future (going to)' },
  { id: 'modal_verbs', label: 'Modal Verbs' },
  { id: 'present_perfect', label: 'Present Perfect' },
];

// Cada estrutura tem 2+ cenários (imagem + conjunto de frases).
// A cada sessão, um cenário é sorteado aleatoriamente para cada estrutura.
// "answers" lista variações aceitas para a mesma frase em inglês.
export const SCENARIOS = [
  // --- Simple Present ---------------------------------------------------
  {
    id: 'girl-icecream',
    structureId: 'simple_present',
    imageQuery: 'girl eating strawberry ice cream sunny day park',
    sentences: [
      { pt: 'Ela gosta de sorvete.', answers: ['She likes ice cream.'] },
      { pt: 'Ela gosta de morango.', answers: ['She likes strawberries.', 'She likes strawberry.'] },
      { pt: 'Ela gosta de dias ensolarados.', answers: ['She likes sunny days.'] },
      { pt: 'Ela come sorvete todos os dias.', answers: ['She eats ice cream every day.'] },
      { pt: 'Ela sorri muito.', answers: ['She smiles a lot.'] },
    ],
  },
  {
    id: 'man-reading',
    structureId: 'simple_present',
    imageQuery: 'man reading book library',
    sentences: [
      { pt: 'Ele lê livros.', answers: ['He reads books.'] },
      { pt: 'Ele gosta de bibliotecas.', answers: ['He likes libraries.'] },
      { pt: 'Ele estuda todos os dias.', answers: ['He studies every day.'] },
      { pt: 'Ele usa óculos.', answers: ['He wears glasses.'] },
      { pt: 'Ele fica quieto.', answers: ['He stays quiet.'] },
    ],
  },

  // --- Present Continuous -------------------------------------------------
  {
    id: 'girl-icecream-now',
    structureId: 'present_continuous',
    imageQuery: 'girl eating strawberry ice cream sunny day park',
    sentences: [
      { pt: 'Ela está comendo sorvete.', answers: ['She is eating ice cream.'] },
      { pt: 'Ela está sorrindo.', answers: ['She is smiling.'] },
      { pt: 'Ela está sentada no parque.', answers: ['She is sitting in the park.'] },
      { pt: 'Ela está usando um vestido azul.', answers: ['She is wearing a blue dress.'] },
      { pt: 'Ela está aproveitando o sol.', answers: ['She is enjoying the sun.'] },
    ],
  },
  {
    id: 'boys-soccer',
    structureId: 'present_continuous',
    imageQuery: 'kids playing soccer park',
    sentences: [
      { pt: 'Os meninos estão jogando futebol.', answers: ['The boys are playing soccer.', 'The boys are playing football.'] },
      { pt: 'Eles estão correndo.', answers: ['They are running.'] },
      { pt: 'Eles estão gritando.', answers: ['They are shouting.'] },
      { pt: 'Um menino está chutando a bola.', answers: ['A boy is kicking the ball.'] },
      { pt: 'Eles estão se divertindo.', answers: ['They are having fun.'] },
    ],
  },

  // --- Simple Past --------------------------------------------------------
  {
    id: 'family-dinner',
    structureId: 'simple_past',
    imageQuery: 'family having dinner together table',
    sentences: [
      { pt: 'Eles jantaram juntos.', answers: ['They had dinner together.'] },
      { pt: 'Eles conversaram muito.', answers: ['They talked a lot.'] },
      { pt: 'A mãe cozinhou a comida.', answers: ['The mother cooked the food.'] },
      { pt: 'O pai lavou os pratos.', answers: ['The father washed the dishes.'] },
      { pt: 'Todos riram bastante.', answers: ['Everyone laughed a lot.'] },
    ],
  },
  {
    id: 'beach-vacation',
    structureId: 'simple_past',
    imageQuery: 'man relaxing beach vacation',
    sentences: [
      { pt: 'Ele viajou para a praia.', answers: ['He traveled to the beach.', 'He travelled to the beach.'] },
      { pt: 'Ele nadou no mar.', answers: ['He swam in the sea.'] },
      { pt: 'Ele tomou sol.', answers: ['He sunbathed.'] },
      { pt: 'Ele tirou muitas fotos.', answers: ['He took a lot of photos.', 'He took many photos.'] },
      { pt: 'Ele relaxou o dia todo.', answers: ['He relaxed all day.'] },
    ],
  },

  // --- Past Continuous ------------------------------------------------------
  {
    id: 'party-dancing',
    structureId: 'past_continuous',
    imageQuery: 'people dancing party night',
    sentences: [
      { pt: 'As pessoas estavam dançando.', answers: ['People were dancing.'] },
      { pt: 'A música estava tocando alto.', answers: ['The music was playing loudly.'] },
      { pt: 'Os amigos estavam conversando.', answers: ['Friends were talking.'] },
      { pt: 'Alguém estava tirando fotos.', answers: ['Someone was taking photos.'] },
      { pt: 'Todos estavam se divertindo.', answers: ['Everyone was having fun.'] },
    ],
  },
  {
    id: 'rain-umbrella',
    structureId: 'past_continuous',
    imageQuery: 'woman walking rain umbrella street',
    sentences: [
      { pt: 'Estava chovendo forte.', answers: ['It was raining hard.'] },
      { pt: 'Ela estava andando na chuva.', answers: ['She was walking in the rain.'] },
      { pt: 'Ela estava segurando um guarda-chuva.', answers: ['She was holding an umbrella.'] },
      { pt: 'As pessoas estavam correndo.', answers: ['People were running.'] },
      { pt: 'O céu estava escuro.', answers: ['The sky was dark.'] },
    ],
  },

  // --- Future with will -----------------------------------------------------
  {
    id: 'graduation',
    structureId: 'future_will',
    imageQuery: 'student graduation cap celebration',
    sentences: [
      { pt: 'Ela vai estudar mais.', answers: ['She will study harder.', 'She will study more.'] },
      { pt: 'Ela vai passar no exame.', answers: ['She will pass the exam.'] },
      { pt: 'Ela vai comemorar depois.', answers: ['She will celebrate later.'] },
      { pt: 'Ela vai ficar orgulhosa.', answers: ['She will feel proud.'] },
      { pt: 'A família dela vai apoiar ela.', answers: ['Her family will support her.'] },
    ],
  },
  {
    id: 'night-sky',
    structureId: 'future_will',
    imageQuery: 'night sky stars moon',
    sentences: [
      { pt: 'O céu vai ficar escuro.', answers: ['The sky will get dark.'] },
      { pt: 'As estrelas vão aparecer.', answers: ['The stars will appear.'] },
      { pt: 'A lua vai brilhar.', answers: ['The moon will shine.'] },
      { pt: 'A temperatura vai cair.', answers: ['The temperature will drop.'] },
      { pt: 'As pessoas vão dormir cedo.', answers: ['People will sleep early.'] },
    ],
  },

  // --- Future with going to --------------------------------------------------
  {
    id: 'packing-suitcase',
    structureId: 'future_going_to',
    imageQuery: 'woman packing suitcase travel',
    sentences: [
      { pt: 'Ela vai viajar amanhã.', answers: ['She is going to travel tomorrow.'] },
      { pt: 'Ela vai visitar a família.', answers: ['She is going to visit her family.'] },
      { pt: 'Ela vai levar duas malas.', answers: ['She is going to take two suitcases.'] },
      { pt: 'Ela vai pegar um avião.', answers: ['She is going to catch a flight.', 'She is going to take a flight.'] },
      { pt: 'Ela vai ficar uma semana.', answers: ['She is going to stay for a week.'] },
    ],
  },
  {
    id: 'chef-cake',
    structureId: 'future_going_to',
    imageQuery: 'chef baking cake kitchen',
    sentences: [
      { pt: 'O chef vai preparar um bolo.', answers: ['The chef is going to make a cake.'] },
      { pt: 'Ele vai usar chocolate.', answers: ['He is going to use chocolate.'] },
      { pt: 'Ele vai decorar com morangos.', answers: ['He is going to decorate it with strawberries.'] },
      { pt: 'Ele vai assar por uma hora.', answers: ['He is going to bake it for an hour.'] },
      { pt: 'Ele vai servir à noite.', answers: ['He is going to serve it tonight.'] },
    ],
  },

  // --- Modal Verbs -------------------------------------------------------------
  {
    id: 'doctor-office',
    structureId: 'modal_verbs',
    imageQuery: 'doctor office patient checkup',
    sentences: [
      { pt: 'Você deve descansar.', answers: ['You should rest.'] },
      { pt: 'Você deve beber água.', answers: ['You should drink water.'] },
      { pt: 'Você pode tomar o remédio.', answers: ['You can take the medicine.'] },
      { pt: 'Você não deve trabalhar hoje.', answers: ['You must not work today.', 'You should not work today.'] },
      { pt: 'Você precisa dormir cedo.', answers: ['You need to sleep early.', 'You have to sleep early.'] },
    ],
  },
  {
    id: 'library-silence',
    structureId: 'modal_verbs',
    imageQuery: 'library silence sign students',
    sentences: [
      { pt: 'Você pode ler aqui.', answers: ['You can read here.'] },
      { pt: 'Você deve ficar em silêncio.', answers: ['You must be quiet.', 'You should be quiet.'] },
      { pt: 'Você não pode comer aqui.', answers: ['You cannot eat here.', "You can't eat here."] },
      { pt: 'Você precisa devolver o livro.', answers: ['You have to return the book.', 'You need to return the book.'] },
      { pt: 'Você pode estudar em grupo.', answers: ['You may study in groups.', 'You can study in groups.'] },
    ],
  },

  // --- Present Perfect ------------------------------------------------------------
  {
    id: 'traveler-passport',
    structureId: 'present_perfect',
    imageQuery: 'traveler passport stamps airport',
    sentences: [
      { pt: 'Ela já viajou para muitos países.', answers: ['She has traveled to many countries.', 'She has travelled to many countries.'] },
      { pt: 'Ela já visitou a França.', answers: ['She has visited France.'] },
      { pt: 'Ela nunca foi à China.', answers: ['She has never been to China.'] },
      { pt: 'Ela já aprendeu três idiomas.', answers: ['She has learned three languages.', 'She has learnt three languages.'] },
      { pt: 'Ela ainda não visitou a África.', answers: ['She has not visited Africa yet.', "She hasn't visited Africa yet."] },
    ],
  },
  {
    id: 'chef-awards',
    structureId: 'present_perfect',
    imageQuery: 'chef awards trophies restaurant',
    sentences: [
      { pt: 'Ele já ganhou vários prêmios.', answers: ['He has won several awards.'] },
      { pt: 'Ele já trabalhou em restaurantes famosos.', answers: ['He has worked in famous restaurants.'] },
      { pt: 'Ele nunca desistiu da cozinha.', answers: ['He has never given up on cooking.'] },
      { pt: 'Ele já escreveu um livro de receitas.', answers: ['He has written a cookbook.'] },
      { pt: 'Ele ainda não abriu seu próprio restaurante.', answers: ['He has not opened his own restaurant yet.', "He hasn't opened his own restaurant yet."] },
    ],
  },
];

export function scenariosFor(structureId) {
  return SCENARIOS.filter((s) => s.structureId === structureId);
}
