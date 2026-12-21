let aPlug = document.getElementById("a-plug");
let aResult = document.getElementById("a-result");
let aFlipped = true;

document.getElementById("a-flip").addEventListener("click", function () {
  aPlug.style.left = "16px";
  aResult.textContent = "";
  aFlipped = !aFlipped;
  aPlug.classList.toggle("flipped");
});

document.getElementById("a-plug-in").addEventListener("click", function () {
  if (aFlipped == false) {
    aPlug.style.left = "124px";
    aResult.textContent = "It fits!";
  } else {
    aPlug.style.left = "44px";
    aResult.textContent = "Bonk!";
    setTimeout(function () {
      aPlug.style.left = "16px";
    }, 300);
  }
});

document.getElementById("a-unplug").addEventListener("click", function () {
  aPlug.style.left = "16px";
  aResult.textContent = "";
});

let cPlug = document.getElementById("c-plug");
let cResult = document.getElementById("c-result");

document.getElementById("c-flip").addEventListener("click", function () {
  cPlug.style.left = "16px";
  cResult.textContent = "";
  cPlug.classList.toggle("flipped");
});

document.getElementById("c-plug-in").addEventListener("click", function () {
  cPlug.style.left = "124px";
  cResult.textContent = "It fits!";
});

document.getElementById("c-unplug").addEventListener("click", function () {
  cPlug.style.left = "16px";
  cResult.textContent = "";
});

let cable = document.getElementById("cable");
let message = document.getElementById("plug-message");
let forceSlider = document.getElementById("force");
let forceText = document.getElementById("force-text");
let compareText = document.getElementById("compare");

let dragging = false;
let pluggedIn = false;
let cableLeft = 0;
let startX = 0;
let holdForce = 0;

cable.addEventListener("pointerdown", function (event) {
  if (pluggedIn == false) {
    dragging = true;
    startX = event.clientX - cableLeft;
  }
});

document.addEventListener("pointermove", function (event) {
  if (dragging) {
    cableLeft = event.clientX - startX;

    if (cableLeft < 0) {
      cableLeft = 0;
    }

    if (cableLeft >= 200) {
      cableLeft = 210;
      dragging = false;
      pluggedIn = true;
      holdForce = Math.floor(Math.random() * 13) + 8;
      message.textContent = "Click! It's plugged in. Now use the slider to pull the cable.";
    }

    cable.style.left = cableLeft + "px";
  }
});

document.addEventListener("pointerup", function () {
  dragging = false;
});

forceSlider.addEventListener("input", function () {
  let force = Number(forceSlider.value);
  forceText.textContent = force;

  if (force == 0) {
    compareText.textContent = "Not pulling";
  } else if (force <= 2) {
    compareText.textContent = "About like a phone hanging from the cable";
  } else if (force <= 7) {
    compareText.textContent = "About the force of a water bottle";
  } else if (force <= 12) {
    compareText.textContent = "About the force of a 1 kg bag";
  } else {
    compareText.textContent = "About the force of a 2 kg bag";
  }

  if (pluggedIn && force >= holdForce) {
    pluggedIn = false;
    cableLeft = 0;
    cable.style.left = "0px";
    message.textContent = "It came out at " + force + " newtons. Drag it back in to try again.";
  }
});

forceSlider.addEventListener("change", function () {
  if (pluggedIn == false) {
    forceSlider.value = 0;
    forceText.textContent = 0;
    compareText.textContent = "Not pulling";
  }
});
