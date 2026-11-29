// Innholdet bak lukene. Rediger fritt: bytt ut spørsmål, legg inn egne familiespørsmål osv.
//
// Typer:
//   quiz    – flervalg, ett forsøk (answer = indeks til riktig alternativ, første = 0)
//   text    – skriv inn svar, tre forsøk (answers = godkjente svar; stor/liten bokstav og tegn spiller ingen rolle)
//   number  – gjett et tall (tiers = [[maks avvik, poeng], ...], jo nærmere jo bedre)
//   crossword – kryssord (brukes på luke 24). Hvert ord har rad, kolonne, retning, svar og hint
//   extra: legg til «extra: { ... }» på en luke for å gjøre den til en dobbeltluke. Del 2 vises når del 1 er besvart.
//          Uten «type» er del 2 en rebus (text), men den kan også være quiz (se luke 3)
//   (poll og task finnes også i koden, men er ikke i bruk)
window.JK_DAYS = {
  1: { type: 'quiz', title: 'Stjernen',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🔔🎶', answers: ['Bjelleklang', 'Jingle Bells'], hint: 'En av verdens mest kjente julesanger. Sleden farer av gårde.' },
       q: 'Hva symboliserer stjernen på toppen av juletreet?',
       options: ['Betlehemsstjernen', 'Nordstjernen', 'Julenissens lykkestjerne', 'Et ønske'], answer: 0,
       explain: 'Betlehemsstjernen, som ifølge julefortellingen viste de vise menn veien til Jesusbarnet.' },

  2: { type: 'text', title: 'Emoji-gåte',
       q: 'Hvilken kjent forestilling er dette?',
       display: '🌰🔨',
       hint: 'Tsjajkovskij skrev musikken. Den handler om en leke som kommer til live.',
       answers: ['Nøtteknekkeren', 'Nøtteknekker', 'The Nutcracker', 'Nutcracker'] },

  3: { type: 'text', title: 'Rebus', tag: 'Rebus',
       q: 'Hva er dette?',
       display: '🦌🔴👃',
       hint: 'Verdens mest kjente reinsdyr.',
       answers: ['Rudolf', 'Rudolf med den røde nesen'],
       extra: { type: 'quiz', title: 'Quiz',
                q: 'Hvor mange reinsdyr trekker julenissens slede dersom vi inkluderer Rudolf?',
                options: ['8', '9', '10', '12'], answer: 1,
                explain: 'Ni: de åtte rein fra det klassiske diktet, pluss Rudolf.' } },

  4: { type: 'text', title: 'Anagram',
       q: 'Bokstavene er blandet. Hvilket ord med 13 bokstaver er det?',
       display: 'E S L T S L N A K Y R R Ø',
       hint: 'Ingen av dem er like.',
       answers: ['Snøkrystaller', 'Snøkrystall'] },

  5: { type: 'number', title: 'Gjett tallet',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🌶️🍪👨', answers: ['Pepperkakemannen', 'Pepperkakemann'], hint: 'Han løper fra alle i eventyret.' },
       q: 'Hvor mange bein har en voksen person? Tell alle beina inni kroppen, ikke bare de to du går på.',
       answer: 206, unit: 'bein',
       tiers: [[0.05, 10], [0.15, 6], [0.3, 3]], fallback: 1,
       explain: 'Voksne har 206 bein. Babyer har rundt 300, men mange vokser sammen.' },

  6: { type: 'text', title: 'Emoji-gåte',
       q: 'Hvilken julefilm skjuler seg bak emojiene?',
       display: '🏠☝️😱',
       hint: 'Foreldrene glemte én ting. Eller rettere sagt: én person.',
       answers: ['Home Alone', 'Hjemme alene', 'Alene hjemme', 'Hjem alene'] },

  7: { type: 'quiz', title: 'Juletreet i London',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🎁 + 📄', answers: ['Gavepapir'], hint: 'Det rives i stykker på julaften.' },
       q: 'Hvilken norsk by sender hvert år et stort juletre til London?',
       options: ['Bergen', 'Oslo', 'Trondheim', 'Stavanger'], answer: 1,
       explain: 'Oslo. Treet står på Trafalgar Square som takk for hjelp under andre verdenskrig.' },

  8: { type: 'text', title: 'Emoji-gåte',
       q: 'Hvilken julefilm skjuler seg bak emojiene?',
       display: '💚😠🎄',
       hint: 'Grønn, grinete og glad i å stjele.',
       answers: ['Grinchen', 'Grinch', 'Slik stjal Grinchen julen', 'How the Grinch Stole Christmas'] },

  9: { type: 'text', title: 'Anagram',
       q: 'Bokstavene er blandet. Hvilket ord med 13 bokstaver er det?',
       display: 'A P E K H P U S E P E K R',
       hint: 'Du kan både bygge det og spise det.',
       answers: ['Pepperkakehus'] },

  10: { type: 'quiz', title: 'Julemat i verden',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🥜🍬🐷', answers: ['Marsipangris'], hint: 'Søt, rosa og spiselig.' },
        q: 'I hvilket land er det blitt tradisjon for mange å spise KFC til jul?',
        options: ['Kina', 'Japan', 'Brasil', 'Island'], answer: 1,
        explain: 'Japan. Siden 1970-tallet har mange japanere bestilt fastfood-kylling til jul.' },

  11: { type: 'text', title: 'Emoji-gåte',
        q: 'Hvilken norsk filmklassiker skjuler seg bak emojiene?',
        display: '🐦🦔🏎️',
        hint: 'Reodor Felgen, Solan og Ludvig.',
        answers: ['Flåklypa Grand Prix', 'Flåklypa Grandprix', 'Flåklypa'] },

  12: { type: 'quiz', title: 'De tre vise menn',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🤫🌃⭐', answers: ['Stille natt', 'Stille natt, hellige natt', 'Silent Night'], hint: 'En av verdens mest kjente julesalmer.' },
        q: 'Hva var de tre gavene de vise menn kom med til Jesusbarnet?',
        options: ['Gull, virak og myrra', 'Gull, sølv og bronse', 'Gull, sølv og myrra', 'Kopper, gull og krydder'], answer: 0,
        explain: 'Gull, virak og myrra.' },

  13: { type: 'text', title: 'Anagram',
        q: 'Bokstavene er blandet. Hvilket ord med 14 bokstaver er det?',
        display: 'Ø R R G S N E I S T N G Y R',
        hint: 'Mandelen gjemmer seg i den.',
        answers: ['Risengrynsgrøt', 'Risengrøt'] },

  14: { type: 'quiz', title: 'Juletreets opphav',
        q: 'Hvilket land regnes ofte som opphavet til tradisjonen med juletre slik vi kjenner den i dag?',
        options: ['Norge', 'Tyskland', 'USA', 'Storbritannia'], answer: 1,
        explain: 'Tyskland. Tradisjonen spredte seg derfra til resten av Europa på 1800-tallet.' },

  15: { type: 'text', title: 'Emoji-gåte',
        q: 'Hvilken julefilm skjuler seg bak emojiene?',
        display: '🚂❄️🎅',
        hint: 'Toget går til Nordpolen.',
        answers: ['Polarekspressen', 'Polar Express', 'The Polar Express'] },

  16: { type: 'quiz', title: 'Norge rundt',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🎄 − 3️⃣ + 🍽️', answers: ['Julemiddag'], hint: 'Tallet 3 er det samme som «tre» her.' },
        q: 'Hva heter Norges nest høyeste fjell?',
        options: ['Galdhøpiggen', 'Glittertind', 'Snøhetta', 'Store Skagastølstind'], answer: 1,
        explain: 'Glittertind i Jotunheimen, bare noen få meter lavere enn Galdhøpiggen (2469 moh.). Store Skagastølstind er nummer tre.' },

  17: { type: 'text', title: 'Emoji-gåte',
        q: 'Hvilken norsk julekalender skjuler seg bak emojiene?',
        display: '🎄👞🛣️',
        hint: 'Klassiker på NRK om en skomaker og noen nisser.',
        answers: ['Jul i Skomakergata', 'Skomakergata'] },

  18: { type: 'quiz', title: 'Luciadagen',
        q: 'Hvilken dato feirer vi Luciadagen?',
        options: ['6. desember', '13. desember', '21. desember', '24. desember'], answer: 1,
        explain: '13. desember, til minne om Sankt Lucia.' },

  19: { type: 'text', title: 'Anagram',
        q: 'Bokstavene er blandet. Hvilket ord med 15 bokstaver er det?',
        display: 'L N R S E E E D N V A T A K D',
        hint: 'Du holder på med en akkurat nå.',
        answers: ['Adventskalender'] },

  20: { type: 'quiz', title: 'Nissens drakt',
       extra: { title: 'Rebus', q: 'Hva forestiller rebusen?', display: '🎅🟦🏔️', answers: ['Jul i Blåfjell', 'Blåfjell'], hint: 'Thorbjørn Egner skrev om dyrene som feirer jul i fjellet.' },
        q: 'Hvilken farge hadde Coca-Colas julenisse opprinnelig før den røde drakten ble populær?',
        options: ['Grønn', 'Blå', 'Lilla', 'Gul'], answer: 0,
        explain: 'Grønn er svaret mange kjenner. Helt nøyaktig var nissen allerede rød før Coca-Cola, men eldre tegninger viste ham ofte i grønt, og noen ganger i brunt eller blått.' },

  21: { type: 'quiz', title: 'Julemiddagen',
        q: 'Hva er den vanligste julemiddagen i Norge?',
        options: ['Pinnekjøtt', 'Ribbe', 'Lutefisk', 'Kalkun'], answer: 1,
        explain: 'Ribbe er mest populær på landsbasis, mens pinnekjøtt er størst på Vestlandet.' },

  22: { type: 'quiz', title: 'Julefortellingen',
        q: 'I hvilken by ble Jesus født ifølge julefortellingen?',
        options: ['Nasaret', 'Jerusalem', 'Betlehem', 'Roma'], answer: 2,
        explain: 'Betlehem.' },

  23: { type: 'quiz', title: 'Hjem alene',
        q: 'Hva heter hovedpersonen i filmen «Home Alone»?',
        options: ['Kevin', 'Buzz', 'Harry', 'Marv'], answer: 0,
        explain: 'Kevin McCallister, spilt av Macaulay Culkin.' },

  24: { type: 'crossword', title: 'Julekryssord',
        // Bonusspørsmål som åpnes etter kryssordet. Gir ingen poeng. Bare riktig alternativ kan velges.
        extra: { type: 'quiz', title: 'Bonusspørsmål', tag: 'Bonus', optional: true, forceCorrect: true, noScore: true,
                 q: 'Hvem har kjøpt den beste julegaven til Adrian?',
                 options: ['Oi shit, det har jeg glemt!!',
                           'Han fortjener ikke gave i år...',
                           'Jeg har brukt minst 10.000kr, hvis ikke må jeg skynde meg ned på butikken før det stenger og kjøpe noe mer!',
                           'Jeg har kjøpt noe fint, håper han blir glad'],
                 answer: 2,
                 explain: 'Selvfølgelig! Det var det eneste riktige svaret. God jul! 🎁' },
        intro: 'Løs alle ordene. Bokstavene i de gule rutene, ovenfra og ned, danner en julehilsen. Du har ett forsøk. Trykk på en rute igjen for å bytte mellom vannrett og loddrett.',
        // r = rad, c = kolonne (begge fra 0), dir = A (vannrett) eller D (loddrett), a = svaret
        // tol: 1 = godtar én feil bokstav i ordet (skrivefeil)
        // keyCells = rutene som danner løsningsordet (i rekkefølge), solution = løsningsordet
        keyCells: [[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6]],
        solution: 'GLEDELIG JUL',
        words: [
          { r: 0, c: 6, dir: 'A', a: 'GLØGG', clue: 'Varm, krydret drikk som mange nyter i adventstiden' },
          { r: 1, c: 1, dir: 'A', a: 'MANDEL', clue: 'Den som finner den i grøten, får marsipangris' },
          { r: 2, c: 6, dir: 'A', a: 'ENGEL', clue: 'Har vinger og kunngjorde fødselen for gjeterne' },
          { r: 3, c: 3, dir: 'A', a: 'FRED', clue: 'Julens store ønske for verden' },
          { r: 4, c: 6, dir: 'A', a: 'ESEL', clue: 'Sto i stallen i Betlehem sammen med oksen' },
          { r: 5, c: 0, dir: 'A', a: 'SNØBALL', clue: 'Formes av snø i hendene og flyr i en vennskapelig vinterkrig' },
          { r: 6, c: 6, dir: 'A', a: 'INGEFÆR', clue: 'Krydder som gir pepperkakene deres varme smak' },
          { r: 7, c: 1, dir: 'A', a: 'BAKING', clue: 'Mange gjør det i ukene før jul for å få «sju slags» kaker' },
          { r: 8, c: 6, dir: 'A', a: 'JULETRE', clue: 'Pyntes med kuler og stjerne i stua' },
          { r: 9, c: 0, dir: 'A', tol: 1, a: 'KENGURU', clue: 'I Australia er det sommer til jul. Dette hoppende dyret er landets symbol' },
          { r: 10, c: 6, dir: 'A', tol: 1, a: 'LUCIA', clue: 'Hun bærer lys i håret 13. desember' }
        ] }
};
