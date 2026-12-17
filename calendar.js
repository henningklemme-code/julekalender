"use strict";

const IMAGE_WIDTH = 1664;
const IMAGE_HEIGHT = 2224;
const STORAGE_KEY = "nissebandens-julekalender";

const doorZones = [
  [500, 545, 735, 765], [742, 545, 966, 765], [967, 545, 1133, 765],
  [440, 770, 630, 1000], [625, 770, 815, 1000],
  [810, 770, 1005, 1000], [1000, 770, 1220, 1000],
  [410, 1000, 600, 1235], [595, 1000, 785, 1235],
  [780, 1000, 970, 1235], [965, 1000, 1150, 1235],
  [1145, 1000, 1320, 1235],
  [285, 1235, 500, 1495], [500, 1235, 730, 1495],
  [730, 1235, 960, 1495], [960, 1235, 1190, 1495],
  [1190, 1235, 1400, 1495],
  [235, 1495, 445, 1750], [445, 1495, 690, 1750],
  [690, 1495, 945, 1750], [945, 1495, 1220, 1750],
  [1220, 1495, 1490, 1750],
  [390, 1745, 575, 2085], [690, 1745, 1000, 2130]
];

const surprises = [
  "Nissehilsen! Du er officielt dagens julehelt.",
  "Dagens nisseopgave: Giv en, du holder af, et stort smil.",
  "Julegåde: Hvad kalder man en snemand om sommeren? En vandpyt!",
  "Find noget rødt i rummet - så har du fundet dagens julefarve.",
  "Nissebonus: Du må vælge den næste julesang, der skal spilles.",
  "Tag tre dybe vejrtrækninger og pust som en snestorm.",
  "Dagens kompliment: Du spreder mere juleglæde, end du tror.",
  "Lav din bedste nissegrimasse til en, der er i nærheden.",
  "Julegåde: Hvad siger juletræet, når det bliver kildet? Av, mine grene!",
  "Gå en lille nissedans - mindst fem fjollede trin.",
  "Du har fået en usynlig pebernød. Mums!",
  "Fortæl en, du holder af, hvad du synes er allerbedst ved dem.",
  "Nissemission: Find på et nyt navn til en rensdyrunge.",
  "Syng første linje af din yndlings julesang.",
  "Dagens magi: Et venligt ord kan gøre hele dagen lysere.",
  "Hop som en glad nisse tre gange på stedet.",
  "Julegåde: Hvad er det bedste ved sne? At man kan lave engle!",
  "Giv dig selv et skulderklap - du klarer det godt!",
  "Nisseopgave: Find på en lille ting, der kan gøre nogen glad.",
  "Du må vælge en hyggelig julefilm til en anden dag.",
  "Lav en lyd, som du tror en meget lille nisse siger.",
  "Dagens gave: Et øjebliks ro og en varm tanke til dig.",
  "Tegn en stjerne i luften med fingeren og ønsk dig noget godt.",
  "Glædelig jul! Du har åbnet alle 24 låger - nisserne jubler!"
];

const specialMarkRight = new Map([
  [1, 900], [7, 550], [8, 720], [9, 915], [10, 1140]
]);
const openedDoors = Array(24).fill(false);

const doorsElement = document.querySelector("#doors");
const marksElement = document.querySelector("#opened-marks");
const progressElement = document.querySelector("#progress");
const noticeElement = document.querySelector("#notice");
const dialog = document.querySelector("#surprise-dialog");
const dialogMessage = document.querySelector("#surprise-message");
const closeDialogButton = document.querySelector("#close-dialog");

function showNotice(message, isError = false) {
  noticeElement.textContent = message;
  noticeElement.classList.toggle("error", isError);
  noticeElement.hidden = false;
}

function loadOpenedDoors() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState !== null) {
      const parsedState = JSON.parse(savedState);
      if (
        !Array.isArray(parsedState.openedDoors) ||
        parsedState.openedDoors.length !== openedDoors.length ||
        !parsedState.openedDoors.every((door) => typeof door === "boolean")
      ) {
        throw new Error("Dataene skal indeholde 24 lågestatusser.");
      }
      openedDoors.splice(0, openedDoors.length, ...parsedState.openedDoors);
    }

    if (new Date().getMonth() === 0) {
      openedDoors.fill(false);
      saveOpenedDoors();
    }
  } catch (error) {
    showNotice(`Kunne ikke indlæse de gemte låger: ${error.message}`, true);
  }
}

function saveOpenedDoors() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ openedDoors }));
  } catch (error) {
    showNotice(
      `Kunne ikke gemme lågerne i browseren. De huskes kun, mens siden er åben: ${error.message}`,
      true
    );
  }
}

function isDoorAvailable(index, currentDate = new Date()) {
  return currentDate.getMonth() !== 11 || currentDate.getDate() >= index + 1;
}

function updateProgress() {
  const openedCount = openedDoors.filter(Boolean).length;
  progressElement.textContent = `${openedCount}/24 låger åbnet`;
}

function openDoor(index) {
  if (!isDoorAvailable(index)) {
    showNotice(`Låge ${index + 1} åbner den ${index + 1}. december.`);
    return;
  }

  openedDoors[index] = true;
  saveOpenedDoors();
  updateProgress();
  updateDoorMarks();
  dialogMessage.textContent = `Låge ${index + 1}: ${surprises[index]}`;
  dialog.showModal();
}

function createDoors() {
  const currentDate = new Date();
  doorZones.forEach((zone, index) => {
    const [left, top, right, bottom] = zone;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "door";
    button.setAttribute("aria-label", `Åbn låge ${index + 1}`);
    button.title = isDoorAvailable(index, currentDate)
      ? `Åbn låge ${index + 1}`
      : `Låge ${index + 1} åbner den ${index + 1}. december`;
    button.disabled = !isDoorAvailable(index, currentDate);
    button.style.left = `${(left / IMAGE_WIDTH) * 100}%`;
    button.style.top = `${(top / IMAGE_HEIGHT) * 100}%`;
    button.style.width = `${((right - left) / IMAGE_WIDTH) * 100}%`;
    button.style.height = `${((bottom - top) / IMAGE_HEIGHT) * 100}%`;
    button.addEventListener("click", () => openDoor(index));
    doorsElement.append(button);
  });
}

function updateDoorMarks() {
  marksElement.replaceChildren();
  openedDoors.forEach((opened, index) => {
    if (!opened) return;

    const mark = document.createElement("span");
    mark.className = "opened-mark";
    mark.textContent = "✓";
    const markRight = specialMarkRight.get(index) ?? doorZones[index][2];
    mark.style.left = `calc(${(markRight / IMAGE_WIDTH) * 100}% - max(18px, 3.125cqw))`;
    mark.style.top = `${(doorZones[index][1] / IMAGE_HEIGHT) * 100}%`;
    marksElement.append(mark);
  });
}

closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

loadOpenedDoors();
createDoors();
updateProgress();
updateDoorMarks();

document.querySelector(".calendar-image").addEventListener("error", () => {
  showNotice("Kalenderbilledet kunne ikke indlæses. Kontrollér at billedfilen ligger i HTML-mappen.", true);
});
document.querySelector(".popup-image").addEventListener("error", () => {
  showNotice("Popup-billedet kunne ikke indlæses. Kontrollér at billedfilen ligger i HTML-mappen.", true);
});
