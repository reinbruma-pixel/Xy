/* ====================================================================
   CONFIG.JS  -  EVERYTHING YOU CAN CHANGE LIVES IN THIS FILE
   Edit a value, save, then refresh index.html in your browser.
   ==================================================================== */
const CONFIG = {

  /* ---------- 1. WORDS ---------- */
  name: "Xylene",                              // her name, added to the title. Example: "Mika"  ("" = no name)
  title: "Happy Birthday",               // big title
  gateTitle: "Surprise! 🎀",             // intro screen: big words
  gateText: "A little something just for you…",   // intro screen: small words
  gateButton: "Tap to open",             // intro screen: button
  bubble: "Happy Birthday! 🎉",          // speech bubble next to Loopy
  typewriter: "Wishing you a day sweeter than candy and brighter than every sparkle.",
  wishTitle: "Make a wish",              // cake section title
  wishIdle: "Close your eyes and make a wish…",
  wishDone: "Your wish is on its way… ✨",
  blowButton: "🕯️ Blow the candles",
  relightButton: "🔥 Relight",
  candles: 3,                            // number of candles on the cake
  wishes: [                              // the three message cards: [emoji, text]
    ["🍭", "May your year be as sweet as your favorite candy."],
    ["💖", "Wishing you love, laughter and lots of tiny happy moments."],
    ["✨", "You deserve every sparkle today and always."]
  ],
  note: "💄 psst… may your day be glossy, glowy and gorgeous. Go wear your favorite lip, you have earned it!",
  footer: "With all the love, have the sweetest birthday 💗",
  showerButton: "🍬 Candy shower",

  loopySays: ["Happy Birthday! 🎉", "You are so loved! 💖", "Have some candy! 🍬", "Make a wish! ✨", "You shine today! 🌟"],  // keep them short. Loopy says the next one each time he is tapped
  balloonTitle: "Pop the balloons",
  balloonHint: "Tap a balloon to read a wish…",
  balloons: [                            // one wish per balloon (add or remove lines freely)
    "May all your wishes come true 🌟",
    "More candy, more laughs, more love 🍬",
    "You make everything brighter ✨",
    "Today is all about you 💖",
    "Dream big, sparkle bigger 🦋",
    "Here is to your best year yet 🎀"
  ],
  balloonDone: "You popped them all! 🎉",
  envelopeButton: "💌 Open your letter",
  envelopeClose: "💌 Close the letter",
  letter: "Happy Birthday, Xy! :)\n\nFirst of all, I hope you have the happiest birthday. I know I've probably said this before without this long kind of message, but I genuinely hope life treats you kindly because you deserve so many good things.\n\nIt's funny how we're still here, still talking, and still somehow part of each other's lives. I don't really know how to explain it, but despite everything that has happened, you've remained someone special to me. There are still little things that remind me of you, and sometimes I find myself remembering moments that I didn't realize would become memories I'd look back on.\n\nI also want you to know that I still appreciate you, more than you probably realize. I appreciate your presence, your personality, the conversations we have, and even the little things that make you who you are.\n\nAnd if I'm being honest, I don't think my feelings have completely disappeared. I'm not saying this to make anything complicated or to expect something from you. I just don't want to pretend that you don't still mean something to me.\n\nAnyways, today is about you, so I hope you enjoy every second of it. Keep being yourself, keep chasing the things that make you happy, and never forget how much you deserve to be appreciated.\n\nHappy birthday once again, Xy. I hope this new chapter of your life brings you countless reasons to smile.\n\nAlways take care of yourself :)",
  signature: "With love 💗",
  from: "Rai :)",                              // who is sending this, shown at the bottom. Example: "Mika"

  /* ---------- 2. LOOPY PICTURES ----------
     Put image files in assets/loopy/ and list them here. The first one shows on the page. */
  loopy: [
    "assets/loopy/loopy1.jpg",
    "assets/loopy/loopy2.jpg",
    "assets/loopy/loopy3.jpg",
    "assets/loopy/loopy4.jpg",
    "assets/loopy/loopy5.jpg",
    "assets/loopy/loopy6.jpg"
  ],
  loopySeconds: 4,                       // seconds before Loopy changes picture

  /* ---------- 3. POLAROIDS (two columns that slide up forever, one on each side) ----------
     Each side needs exactly 10 entries. They repeat when the last one has passed.
     ""  = empty frame        "assets/photos/us.jpg" = your photo (put the file in assets/photos/)
     With a caption:  { photo: "assets/photos/us.jpg", caption: "Our trip" } */
  polaroids: {
    left:  ["assets/photos/her1.jpg", "assets/photos/her2.jpg", "assets/photos/her3.jpg", "assets/photos/her4.jpg", "assets/photos/her5.jpg", "assets/photos/her6.jpg", "assets/photos/her7.jpg", "assets/photos/her8.jpg", "assets/photos/her9.jpg", "assets/photos/her10.jpg"],
    right: ["assets/photos/her11.jpg", "assets/photos/her12.jpg", "assets/photos/her13.jpg", "assets/photos/her14.jpg", "assets/photos/her15.jpg", "assets/photos/her16.jpg", "assets/photos/her17.jpg", "assets/photos/her18.jpg", "assets/photos/her19.jpg", "assets/photos/her20.jpg"]
  },
  polaroidSeconds: 50,                   // seconds for one full loop (bigger = slower)

  /* ---------- 4. MUSIC (only you can change it, here in the code) ----------
     file: "synth:birthday" or "synth:twinkle" = built-in tunes (edit the notes below)
           or a song file, for example "assets/music/mysong.mp3" (put the file in assets/music/)
     bpm: speed of the built-in tunes     autoplay: start when the intro is opened     volume: 0 to 1 */
  music: { file: "assets/music/you.mp3", bpm: 200, autoplay: true, volume: 1.0},
  /* Built-in tunes. Each note is "midiNote:beats", separated by spaces (beats default to 1).
     60 = middle C, 62 = D, 64 = E, 65 = F, 67 = G, 69 = A, 71 = B, 72 = high C. Add 12 to go one octave up. */
  tunes: {
    birthday: "67:.75 67:.25 69 67 72 71:2 67:.75 67:.25 69 67 74 72:2 67:.75 67:.25 79 76 72 71 69:2 77:.75 77:.25 76 72 74 72:2",
    twinkle: "72 72 79 79 81 81 79:2 77 77 76 76 74 74 72:2 79 79 77 77 76 76 74:2 79 79 77 77 76 76 74:2 72 72 79 79 81 81 79:2 77 77 76 76 74 74 72:2"
  },

  /* ---------- 5. COLORS ---------- */
  colors: { bg1: "#ffe3ef", bg2: "#ffb0d3", ink: "#8a1f55", acc: "#ff4f9a" },

  /* ---------- 6. FLOATING EMOJI ---------- */
  floaters: ["🍬", "🍭", "🍩", "🍓", "🎈", "💖", "✨", "🧁", "🍥"]
};
