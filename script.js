// temp verification hook: ?snap flattens the page for headless screenshots
if (new URLSearchParams(location.search).has("snap")) document.documentElement.classList.add("snap");

// Kick off hero draw-on animations once fonts are ready (SVG text needs the real font)
document.fonts.ready.then(() => document.body.classList.add("loaded"));

// Draw-on-scroll: sketchy frames, scribble underlines, fade reveals
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("inview");
        observer.unobserve(e.target);
      }
    }
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".card, .section-title, .reveal, .bg-doodle").forEach((el) => observer.observe(el));

// Hero word loop with a hand-written type/erase effect
const words = ["doodling", "sketching", "inking", "scribbling", "dragon-ing"];
const loopEl = document.getElementById("loopWord");
let wordIdx = 0;

function typeWord(word, i = 0) {
  loopEl.textContent = word.slice(0, i);
  if (i <= word.length) setTimeout(() => typeWord(word, i + 1), 90);
  else setTimeout(() => eraseWord(word.length), 2000);
}

function eraseWord(i) {
  loopEl.textContent = words[wordIdx].slice(0, i);
  if (i > 0) setTimeout(() => eraseWord(i - 1), 45);
  else {
    wordIdx = (wordIdx + 1) % words.length;
    typeWord(words[wordIdx]);
  }
}

setTimeout(() => eraseWord(words[0].length), 3500);
