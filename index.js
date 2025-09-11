let level = 1;
let trashcount = 3;
let recycled = 0;
let trashitems = [];

const trashTypes = ["🍌", "🍕", "💩", "🥑", "🤡"];


const catchsound = new Audio("mixkit-winning-a-coin-video-game-2069.wav");
const bgmusic = new Audio("mixkit-game-level-music-689.wav");
bgmusic.loop = true; // make it repeat
let musicStarted = false;

function startMusic() {
  if (!musicStarted) {
    bgmusic.play().catch(() => console.log("Background music blocked"));
    musicStarted = true;
  }
}

// Add event listeners for both desktop and mobile interactions
document.addEventListener("click", startMusic, { once: true });
document.addEventListener("touchstart", startMusic, { once: true });




// const catchsound = new Audio("mixkit-winning-a-coin-video-game-2069.wav");
// const bgmusic = new Audio("mixkit-game-level-music-689.wav");

// let musicStarted = false;

// // Start music on click or touch
// document.addEventListener("click", () => {
//   if (!musicStarted) {
//     bgmusic.play().catch(() => console.log("Background music blocked"));
//     musicStarted = true;
//   }
// });
// document.addEventListener("touchstart", () => {
//   if (!musicStarted) {
//     bgmusic.play().catch(() => console.log("Background music blocked"));
//     musicStarted = true;
//   }
// });

const bin = document.querySelector(".bin");
const message = document.querySelector(".massage");
const leveldisplay = document.querySelector(".level");

function createtrash(num) {
  for (let i = 0; i < num; i++) {
    let type = trashTypes[Math.floor(Math.random() * trashTypes.length)];
    let trash = document.createElement("div");
    trash.textContent = type;
    trash.classList.add("trash");

    let size = Math.random() * 2 + 2;
    trash.style.fontSize = size + "rem";
    trash.style.position = "absolute";
    trash.style.left = Math.random() * (window.innerWidth - 50) + "px";
    trash.style.top = Math.random() * (window.innerHeight - 150) + "px";

    document.body.appendChild(trash);
    trashitems.push(trash);

    // Unified drag function for both mouse and touch
    function startDrag(pageX, pageY) {
      let shiftX = pageX - trash.getBoundingClientRect().left;
      let shiftY = pageY - trash.getBoundingClientRect().top;

      trash.style.position = "absolute";
      trash.style.zIndex = 1000;

      function moveAt(x, y) {
        trash.style.left = x - shiftX + "px";
        trash.style.top = y - shiftY + "px";
      }

      moveAt(pageX, pageY);

      function onMove(event) {
        event.preventDefault(); // prevent scrolling on touch
        let x, y;
        if (event.type.startsWith("touch")) {
          let touch = event.touches[0];
          x = touch.pageX;
          y = touch.pageY;
        } else {
          x = event.pageX;
          y = event.pageY;
        }
        moveAt(x, y);
      }

      function endDrag() {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", endDrag);
        document.removeEventListener("touchmove", onMove);
        document.removeEventListener("touchend", endDrag);

        let binRect = bin.getBoundingClientRect();
        let trashRect = trash.getBoundingClientRect();

        if (
          trashRect.left + trashRect.width / 2 > binRect.left &&
          trashRect.left + trashRect.width / 2 < binRect.right &&
          trashRect.top + trashRect.height / 2 > binRect.top &&
          trashRect.top + trashRect.height / 2 < binRect.bottom
        ) {
          trash.remove();
          recycled++;
          message.textContent = "Good Job! You collected " + recycled + " trashes";
          catchsound.currentTime = 0;
          catchsound.play();

          if (recycled === trashcount) {
            level++;
            trashcount += 2;
            recycled = 0;
            message.textContent = "Level up! New trash incoming...";
            leveldisplay.textContent = "Level: " + level;
            createtrash(trashcount);
          }

          bin.style.transform = "scale(1.5)";
          setTimeout(() => {
            bin.style.transform = "scale(1.2)";
          }, 200);
        }
      }

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", endDrag);
      document.addEventListener("touchmove", onMove, { passive: false });
      document.addEventListener("touchend", endDrag);
    }

    trash.addEventListener("mousedown", (e) => startDrag(e.pageX, e.pageY));
    trash.addEventListener(
      "touchstart",
      (e) => startDrag(e.touches[0].pageX, e.touches[0].pageY),
      { passive: false }
    );
  }
}

// Initialize trash
createtrash(trashcount);

// Paw animation
setInterval(() => {
  let paw = document.createElement("div");
  paw.textContent = "🐾";
  paw.style.position = "absolute";
  paw.style.fontSize = "3rem";
  paw.style.left = Math.random() * (window.innerWidth - 100) + "px";
  paw.style.top = Math.random() * (window.innerHeight - 100) + "px";
  document.body.appendChild(paw);

  trashitems.forEach((trash) => {
    trash.style.left = Math.random() * (window.innerWidth - 50) + "px";
    trash.style.top = Math.random() * (window.innerHeight - 150) + "px";
  });

  setTimeout(() => paw.remove(), 1000);
}, 3000);

