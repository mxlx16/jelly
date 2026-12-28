// ============ EDIT THIS FILE ============
// Day 1 = START_DATE. Each day unlocks PER_DAY windows at midnight (her phone's time).
// 18 windows / 3 per day = 6 days: Dec 27, 28, 29, 30, 31 and Jan 1.
const START_DATE = "2026-12-27";
const PER_DAY = 3;

const NAME = "Angelica";
const LEDE = "A little gingerbread house of us, on a sandbar of our own. Three windows open each morning until the new year.";
const SIGN = "home is you";                 // piped onto the roof
const SIGN_OFF = "from Bali, with love";     // at the very bottom

// Photos and videos are sealed: put the originals in _private/ as 01.jpg, 05.mov … 18.jpg and run  node tools/seal.mjs
// Only photos/NN.bin (encrypted) are ever published. She types the secret word once on her phone.
const UNLOCK_HINT = "Type our secret word.";
const WINDOWS = [
  // Dec 27
  { photo: "photos/01.bin", quote: "Every day with you is my favourite day." },
  { photo: "photos/02.bin", quote: "You're the warmest thing about winter, even in the tropics." },
  { photo: "photos/03.bin", quote: "Home isn't a place. It's you." },
  // Dec 28
  { photo: "photos/04.bin", quote: "You're sweeter than every cookie in this house." },
  { photo: "photos/05.bin", quote: "My heart still does the little jump when I see you." },
  { photo: "photos/06.bin", quote: "I'd choose you in every lifetime." },
  // Dec 29
  { photo: "photos/07.bin", quote: "You make ordinary days feel like holidays." },
  { photo: "photos/08.bin", quote: "I love you more than a sunset swim. And that's a lot." },
  { photo: "photos/09.bin", quote: "Even my bad days get better when you laugh." },
  // Dec 30
  { photo: "photos/10.bin", quote: "You're my person. Always." },
  { photo: "photos/11.bin", quote: "Let's be old and sun-kissed together." },
  { photo: "photos/12.bin", quote: "My favourite place is right next to you." },
  // Dec 31
  { photo: "photos/13.bin", quote: "Thank you for every little moment this year." },
  { photo: "photos/14.bin", quote: "This year was better because you were in it." },
  { photo: "photos/15.bin", quote: "Midnight kiss reserved. Only for you." },
  // Jan 1
  { photo: "photos/16.bin", quote: "New year, same favourite person." },
  { photo: "photos/17.bin", quote: "365 more days of you? Yes please." },
  { photo: "photos/18.bin", quote: "Happy new year, my love. Here's to forever with you." },
];
