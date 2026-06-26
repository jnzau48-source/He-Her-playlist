// ======================
// FLOATING PARTICLES
// ======================

const particles =
document.getElementById("particles");

for(let i = 0; i < 40; i++){

  const particle =
  document.createElement("div");

  particle.style.position =
  "absolute";

  particle.style.width =
  "6px";

  particle.style.height =
  "6px";

  particle.style.borderRadius =
  "50%";

  particle.style.background =
  "#ff8de1";

  particle.style.left =
  Math.random() * 100 + "vw";

  particle.style.top =
  Math.random() * 100 + "vh";

  particle.style.opacity =
  Math.random();

  particle.style.animation =
  `float ${5 + Math.random()*10}s linear infinite`;

  particles.appendChild(particle);

}

const style =
document.createElement("style");

style.innerHTML = `

@keyframes float{

  0%{
    transform:translateY(0px);
  }

  50%{
    transform:translateY(-80px);
  }

  100%{
    transform:translateY(0px);
  }

}
`;

document.head.appendChild(style);


// ======================
// HERO TEXT ROTATION
// ======================

const heroText =
document.getElementById("hero-text");

const moods = [

  "Press play and drift.",

  "20 songs. 20 moods. One universe.",

  "Late night energy activated.",

  "Music hits different here.",

  "Some songs flirt harder than people.",

  "Welcome to ClaudiaMix 💜"

];

let moodIndex = 0;

setInterval(() => {

  moodIndex++;

  if(moodIndex >= moods.length){
    moodIndex = 0;
  }

  heroText.style.opacity = 0;

  setTimeout(() => {

    heroText.innerText =
    moods[moodIndex];

    heroText.style.opacity = 1;

  }, 400);

}, 4000);


// ======================
// AUDIO INTERACTION
// ======================

const players =
document.querySelectorAll("audio");

players.forEach(player => {

  player.addEventListener("play", () => {

    players.forEach(other => {

      if(other !== player){
        other.pause();
      }

    });

    document
    .querySelectorAll(".song-card")
    .forEach(card => {

      card.classList.remove("playing");

      card.classList.add("dimmed");

    });

    const activeCard =
    player.closest(".song-card");

    activeCard.classList.remove("dimmed");

    activeCard.classList.add("playing");

  });

  player.addEventListener("pause", () => {

    player
    .closest(".song-card")
    .classList.remove("playing");

    document
    .querySelectorAll(".song-card")
    .forEach(card => {

      card.classList.remove("dimmed");

    });

  });

});


// ======================
// SHUFFLE EFFECT
// ======================

const shuffleBtn =
document.getElementById("shuffle-btn");

shuffleBtn.addEventListener("click", () => {

  const grid =
  document.querySelector(".playlist-grid");

  const cards =
  Array.from(
    document.querySelectorAll(".song-card")
  );

  cards.sort(() => Math.random() - 0.5);

  cards.forEach(card => {

    grid.appendChild(card);

  });

});


// ======================
// VIDEO SPEED
// ======================

const bgVideo =
document.getElementById("bg-video");

bgVideo.playbackRate = 0.85;
