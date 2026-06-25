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

// FLOAT ANIMATION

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
    });

    player
    .closest(".song-card")
    .classList.add("playing");

  });

  player.addEventListener("pause", () => {

    player
    .closest(".song-card")
    .classList.remove("playing");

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
