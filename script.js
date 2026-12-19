/* ========================================
   BIRTHDAY LOVE — MAIN JAVASCRIPT
   ======================================== */

// SCREEN ELEMENTS

const welcomeScreen = document.getElementById("welcome-screen");
const letterScreen = document.getElementById("letter-screen");
const commitmentScreen = document.getElementById("commitment-screen");
const proposalScreen = document.getElementById("proposal-screen");
const celebrationScreen = document.getElementById("celebration-screen");

// FORM ELEMENTS

const welcomeForm = document.getElementById("welcome-form");
const nameInput = document.getElementById("her-name");
const dobInput = document.getElementById("her-dob");
const formError = document.getElementById("form-error");

// LETTER ELEMENTS

const loveLetter = document.getElementById("love-letter");
const scrollHint = document.getElementById("scroll-hint");
const commitmentButton = document.getElementById("commitment-button");

// NAVIGATION BUTTONS

const continueButton = document.getElementById("continue-button");
const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const replayButton = document.getElementById("replay-button");

// STATE

let noClickCount = 0;
let noButtonTimer = null;
let noButtonOriginalParent = noButton.parentElement;
let noButtonOriginalNextSibling = noButton.nextSibling;


// ========================================
// SCREEN NAVIGATION
// ========================================

const screens = [
  welcomeScreen,
  letterScreen,
  commitmentScreen,
  proposalScreen,
  celebrationScreen
];

function showScreen(screenToShow) {
  screens.forEach(screen => {
    screen.hidden = screen !== screenToShow;
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ========================================
// DATE OF BIRTH FORMATTING
// ========================================

dobInput.addEventListener("input", function () {
  let digits = this.value.replace(/\D/g, "").slice(0, 8);

  let formatted = digits;

  if (digits.length > 2) {
    formatted =
      digits.slice(0, 2) + "/" +
      digits.slice(2);
  }

  if (digits.length > 4) {
    formatted =
      digits.slice(0, 2) + "/" +
      digits.slice(2, 4) + "/" +
      digits.slice(4);
  }

  this.value = formatted;
});


// ========================================
// DATE VALIDATION
// ========================================

function validateDOB(value) {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) {
    return false;
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const date = new Date(year, month - 1, day);

  const isRealDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isRealDate) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (date > today) {
    return false;
  }

  return true;
}


// ========================================
// LOVE LETTER CONTENT
// ========================================

function createLoveLetter(name) {
  const paragraphs = [
    `My dearest ${name}, ❤️`,

    `I don't really know where to begin, because sometimes words feel too small for everything I want to say. But today, I want to try. I want you to have something you can read whenever you need a reminder of how special you are to me. Something that feels like a little piece of my heart, written just for you.`,

    `You came into my life and somehow made ordinary moments feel different. The little conversations, the random jokes, the silly things we talk about, and even the quiet moments have become memories I want to keep. It's funny how one person can make a normal day feel like something worth remembering.`,

    `I love the way you make me smile without even trying. Sometimes it's something you say, sometimes it's the way you react to the smallest things, and sometimes it's simply knowing that you're there. You probably don't realise how many little moments you make better just by being yourself.`,

    `I don't want you to think that you have to be perfect for me. You don't have to have everything figured out, you don't have to be happy every second, and you don't have to pretend that everything is okay when it isn't. I want you to feel comfortable being yourself around me. The real you is the person I want to know, understand, and appreciate.`,

    `I hope I can be someone you can talk to about absolutely anything. Your exciting news, your random thoughts, your worries, your dreams, and even the most unnecessary stories. I want to listen, not because I have to, but because what matters to you matters to me.`,

    `There will be days when things don't go exactly as planned. We might misunderstand each other, get annoyed over silly things, or have moments when finding the right words feels difficult. But I hope we always choose honesty, patience, and understanding. I don't expect a perfect story. I want a genuine one.`,

    `I want us to celebrate each other's little victories. I want to hear about the things you're proud of, encourage you when something feels difficult, and remind you that your dreams deserve space to grow. Your life is your own, your ambitions are important, and I want to see you become everything you want to be.`,

    `If I could give you one thing, it would be the ability to see yourself through the eyes of someone who appreciates you. You would see how much warmth you bring into ordinary moments, how your presence can change the mood of a day, and how many reasons there are to be grateful that you exist.`,

    `I want to make memories with you that we can laugh about years later. The kind of memories that begin with absolutely nothing special and somehow become our favourite stories. Maybe they will be small adventures, unexpected conversations, celebrations, or simply spending time together. Whatever they are, I hope they are ours.`,

    `And please remember something: you never need to earn kindness, attention, or respect by being someone else. You deserve all three simply because you're a person who matters. I hope I can show you that through my actions, not just through a collection of pretty words on a screen.`,

    `Thank you for being you, ${name}. Thank you for the smiles, the conversations, the memories, and all the little things that might seem ordinary to you but mean a lot to me. I may not always find the perfect way to express what I feel, but I never want you to doubt that I appreciate having you in my life.`,

    `So here's my little promise: I'll keep trying to understand you better, communicate honestly, respect you, support your individuality, and make room for laughter even on the most ordinary days. I want us to keep learning about each other rather than assuming we already know everything.`,

    `If life gives us a thousand different chapters, I hope we get to fill many of them with beautiful memories. And if we ever look back at this moment, I hope we smile at how a simple birthday surprise turned into another little memory we get to call ours.`,

    `Happy birthday, my favourite person. Keep being curious, keep dreaming, keep laughing, and never forget how much you matter. I hope this year brings you happiness, confidence, new experiences, and countless reasons to smile.`,

    `With all my love, today and always. ❤️`,

    `Yours, with a heart full of love. 💐`
  ];

  loveLetter.innerHTML = "";

  paragraphs.forEach(paragraph => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    loveLetter.appendChild(p);
  });
}


// ========================================
// LOVE LETTER SCROLL UNLOCK
// ========================================

function checkLetterScroll() {
  const isAtBottom =
    loveLetter.scrollTop + loveLetter.clientHeight >=
    loveLetter.scrollHeight - 10;

  if (isAtBottom) {
    commitmentButton.disabled = false;
    scrollHint.textContent = "You've reached the end. ❤️";
  }
}

loveLetter.addEventListener("scroll", checkLetterScroll);


// ========================================
// WELCOME FORM SUBMISSION
// ========================================

welcomeForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const herName = nameInput.value.trim();
  const herDOB = dobInput.value.trim();

  formError.textContent = "";

  if (!herName) {
    formError.textContent = "Please enter your name.";
    return;
  }

  if (!validateDOB(herDOB)) {
    formError.textContent =
      "Please enter a valid date in DD/MM/YYYY format.";
    return;
  }

  createLoveLetter(herName);

  commitmentButton.disabled = true;
  scrollHint.textContent =
    "Keep reading... there's more below ❤️";

  showScreen(letterScreen);

  loveLetter.scrollTop = 0;

  // Handle cases where the content is shorter than the scroll area.
  requestAnimationFrame(checkLetterScroll);
});


// ========================================
// SCREEN 2 → SCREEN 3
// ========================================

commitmentButton.addEventListener("click", function () {
  if (commitmentButton.disabled) return;

  showScreen(commitmentScreen);
});


// ========================================
// SCREEN 3 → SCREEN 4
// ========================================

continueButton.addEventListener("click", function () {
  showScreen(proposalScreen);
});


// ========================================
// NO BUTTON POSITION CONTROL
// ========================================

function restoreNoButton() {
  if (noButtonTimer) {
    clearTimeout(noButtonTimer);
    noButtonTimer = null;
  }

  if (noButton.parentElement !== noButtonOriginalParent) {
    noButtonOriginalParent.insertBefore(
      noButton,
      noButtonOriginalNextSibling
    );
  }

  noButton.style.position = "";
  noButton.style.top = "";
  noButton.style.left = "";
  noButton.style.right = "";
  noButton.style.bottom = "";
  noButton.style.zIndex = "";
  noButton.style.display = "";
}

function moveNoButton() {
  const margin = 18;

  // Remember the button's current screen position.
  const rect = noButton.getBoundingClientRect();

  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;

  const maxX = Math.max(
    margin,
    window.innerWidth - buttonWidth - margin
  );

  const maxY = Math.max(
    margin,
    window.innerHeight - buttonHeight - margin
  );

  const corners = [
    { left: margin, top: margin },
    { left: maxX, top: margin },
    { left: margin, top: maxY },
    { left: maxX, top: maxY }
  ];

  const position = corners[
    Math.floor(Math.random() * corners.length)
  ];

  if (noButton.parentElement !== document.body) {
    document.body.appendChild(noButton);
  }

  noButton.style.position = "fixed";
  noButton.style.right = "auto";
  noButton.style.bottom = "auto";
  noButton.style.zIndex = "1000";

  // Keep its current position before moving.
  noButton.style.left = rect.left + "px";
  noButton.style.top = rect.top + "px";

  noButton.getBoundingClientRect();

  // Smoothly travel to the selected corner.
  requestAnimationFrame(() => {
    noButton.style.left = position.left + "px";
    noButton.style.top = position.top + "px";
  });
}

noButton.addEventListener("click", function () {
  noClickCount++;

  if (noClickCount < 6) {
    moveNoButton();
    return;
  }

  // Sixth click: temporarily hide the button.

  noButton.style.display = "none";

  if (noButtonTimer) {
    clearTimeout(noButtonTimer);
  }

  noButtonTimer = setTimeout(function () {
    restoreNoButton();
  }, 60000);
});


// ========================================
// YES BUTTON → CELEBRATION
// ========================================

yesButton.addEventListener("click", function () {
  restoreNoButton();
  showScreen(celebrationScreen);
});


// ========================================
// REPLAY EVERYTHING
// ========================================

replayButton.addEventListener("click", function () {
  // Reset the NO button and its timer.

  restoreNoButton();
  noClickCount = 0;

  // Reset the form.

  welcomeForm.reset();
  formError.textContent = "";

  // Reset the love letter.

  loveLetter.innerHTML = "";
  loveLetter.scrollTop = 0;

  commitmentButton.disabled = true;

  scrollHint.textContent =
    "Keep reading... there's more below ❤️";

  // Return to the welcome screen.

  showScreen(welcomeScreen);
});


// ========================================
// INITIAL STATE
// ========================================

showScreen(welcomeScreen);
