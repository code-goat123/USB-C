let aPlug = document.getElementById("a-plug");
let aResult = document.getElementById("a-result");
let aTriesText = document.getElementById("a-tries");
let aFlipped = false;
let aNeedsFlip = Math.random() < 0.5;
let aTries = 0;

document.getElementById("a-flip").addEventListener("click", function () {
  aFlipped = !aFlipped;
  aPlug.classList.toggle("flipped");
});

document.getElementById("a-plug-in").addEventListener("click", function () {
  aTries = aTries + 1;
  aTriesText.textContent = aTries;

  if (aFlipped == aNeedsFlip) {
    aResult.textContent = "It fits!";
    aNeedsFlip = Math.random() < 0.5;
  } else {
    aResult.textContent = "Wrong way up. Flip it and try again.";
  }
});

let cPlug = document.getElementById("c-plug");
let cResult = document.getElementById("c-result");
let cTriesText = document.getElementById("c-tries");
let cTries = 0;

for (let i = 0; i < 12; i++) {
  let topPin = document.createElement("div");
  topPin.className = "pin";
  document.getElementById("row-top").appendChild(topPin);

  let bottomPin = document.createElement("div");
  bottomPin.className = "pin";
  document.getElementById("row-bottom").appendChild(bottomPin);
}

document.getElementById("c-flip").addEventListener("click", function () {
  cPlug.classList.toggle("flipped");
});

document.getElementById("c-plug-in").addEventListener("click", function () {
  cTries = cTries + 1;
  cTriesText.textContent = cTries;
  cResult.textContent = "It fits!";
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
