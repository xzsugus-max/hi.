const words = ["สวัสดีครับ." ];
const colors = ["#ffffff"];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const textEl = document.getElementById("text");

function typeEffect() {
  const currentWord = words[wordIndex];
  textEl.style.color = colors[wordIndex % colors.length];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  textEl.textContent = currentWord.substring(0, charIndex);

  let speed = isDeleting ? 120 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1000;
    isDeleting = true;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();
