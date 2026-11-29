// Innstillinger for julekalenderen.
// Eneste du MÅ endre er DB_URL (se README.md, steg 1).
window.JK_CONFIG = {
  // Lim inn Firebase Realtime Database-adressen din her, uten skråstrek på slutten.
  // Eksempel: "https://familie-julekalender-default-rtdb.europe-west1.firebasedatabase.app"
  // La den stå tom for demo-modus (poeng lagres kun på denne enheten).
  DB_URL: "https://julekalender2026-default-rtdb.europe-west1.firebasedatabase.app",

  TITLE: "Familiens julekalender",
  YEAR: 2026,
  TZ: "Europe/Oslo",
  DAYS: 24,

  POINTS: {
    quiz: 10,          // riktig svar på quiz
    text: [10, 6, 3],  // emoji-gåter og anagram: poeng på 1., 2. og 3. forsøk
    poll: 5,           // for å delta i en avstemning
    task: 10,          // for å ha gjort dagens oppdrag
    crossword: 2,      // per riktig ord i kryssordet (luke 24)
    crosswordAll: 8,   // ekstra hvis hele kryssordet er riktig
    streakMax: 5       // streakbonus: +1 første dag, +2 neste osv. opp til dette. Krever riktig svar på selve dagen, dag etter dag
  }
};
