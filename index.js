let level = 1;
let trashcount = 3;
let recycled = 0;
let trashitems = [];

const trashTypes = ["🍌", "🍕", "💩", "🥑", "🤡"];

const catchsound = new Audio("mixkit-winning-a-coin-video-game-2069.wav");

const bgmusic = new Audio("mixkit-game-level-music-689.wav");

let musicStarted = false;

document.addEventListener("click", () => {
  if (!musicStarted) {
    bgmusic.play().catch(() => console.log("Background music blocked"));
    musicStarted = true;

    
  }


  
});




document.addEventListener("touchstart", () => {
  if (!musicStarted) {
    bgmusic.play().catch(() => console.log("Background music blocked"));
    musicStarted = true;

    
  }

});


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

    trash.onmousedown = function (event) {
      let shiftX = event.clientX - trash.getBoundingClientRect().left;
      let shiftY = event.clientY - trash.getBoundingClientRect().top;

      trash.style.position = "absolute";
      trash.style.zIndex = 1000;

      

      function moveAt(pageX, pageY) {
        trash.style.left = pageX - shiftX + "px";
        trash.style.top = pageY - shiftY + "px";
      }

      moveAt(event.pageX, event.pageY);

      document.onmousemove = function (event) {
        moveAt(event.pageX, event.pageY);
      };







// Touch events for mobile
trash.ontouchstart = function(event) {
    let touch = event.touches[0]; // get first finger
    let shiftX = touch.clientX - trash.getBoundingClientRect().left;
    let shiftY = touch.clientY - trash.getBoundingClientRect().top;

    trash.style.position = "absolute";
    trash.style.zIndex = 1000;

    function moveAt(pageX, pageY) {
        trash.style.left = pageX - shiftX + "px";
        trash.style.top = pageY - shiftY + "px";
    }

    moveAt(touch.pageX, touch.pageY);

    document.ontouchmove = function(event) {
        let touch = event.touches[0];
        moveAt(touch.pageX, touch.pageY);
    };

    trash.ontouchend = function() {
        document.ontouchmove = null;
        trash.ontouchend = null;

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
    };
};







      
      

      trash.onmouseup = function () {
        document.onmousemove = null;
        trash.onmouseup = null;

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
          message.textContent =
            "Good Job !you collected  " + recycled + " trashes";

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
      };
    };
  }
}

createtrash(trashcount);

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




