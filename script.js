
let container = document.getElementById("array-container");
let speedInput = document.getElementById("speed");

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function getSpeed() {
  return 350 - speedInput.value;
}

function generateArray() {
  container.innerHTML = "";
  for (let i = 0; i < 25; i++) {
    let value = Math.floor(Math.random() * 250) + 20;
    let bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${value}px`;
    container.appendChild(bar);
  }
}

function disableControls(state) {
  document.querySelectorAll("button, select, input").forEach(el => {
    el.disabled = state;
  });
}

async function startSorting() {
  let algo = document.getElementById("algo").value;

  updateComplexity(algo);
  disableControls(true);

  if (algo === "bubble") await bubbleSort();
  else if (algo === "selection") await selectionSort();
  else await insertionSort();

  disableControls(false);
}


function updateComplexity(algo) {
  let text = "";

  if (algo === "bubble") {
    text = "Time Complexity: O(n²)";
  } 
  else if (algo === "selection") {
    text = "Time Complexity: O(n²)";
  } 
  else if (algo === "insertion") {
    text = "Time Complexity: O(n²)";
  }

  document.getElementById("complexity").innerText = text;
}

//  Bubble Sort
async function bubbleSort() {
  let bars = document.getElementsByClassName("bar");

  for (let i = 0; i < bars.length; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {

      bars[j].style.background = "red";
      bars[j+1].style.background = "red";

      await sleep(getSpeed());

      let h1 = parseInt(bars[j].style.height);
      let h2 = parseInt(bars[j+1].style.height);

      if (h1 > h2) {
        bars[j].style.height = `${h2}px`;
        bars[j+1].style.height = `${h1}px`;
      }

      bars[j].style.background = "#00ffcc";
      bars[j+1].style.background = "#00ffcc";
    }

    bars[bars.length-i-1].style.background = "green";
  }
}

//  Selection Sort
async function selectionSort() {
  let bars = document.getElementsByClassName("bar");

  for (let i = 0; i < bars.length; i++) {
    let min = i;
    bars[min].style.background = "yellow";

    for (let j = i+1; j < bars.length; j++) {
      bars[j].style.background = "red";
      await sleep(getSpeed());

      if (parseInt(bars[j].style.height) < parseInt(bars[min].style.height)) {
        bars[min].style.background = "#00ffcc";
        min = j;
      } else {
        bars[j].style.background = "#00ffcc";
      }
    }

    let temp = bars[i].style.height;
    bars[i].style.height = bars[min].style.height;
    bars[min].style.height = temp;

    bars[min].style.background = "#00ffcc";
    bars[i].style.background = "green";
  }
}

//  Insertion Sort
async function insertionSort() {
  let bars = document.getElementsByClassName("bar");

  for (let i = 1; i < bars.length; i++) {
    let key = parseInt(bars[i].style.height);
    let j = i - 1;

    bars[i].style.background = "yellow";
    await sleep(getSpeed());

    while (j >= 0 && parseInt(bars[j].style.height) > key) {
      bars[j].style.background = "red";

      bars[j+1].style.height = bars[j].style.height;
      j--;

      await sleep(getSpeed());
    }

    bars[j+1].style.height = `${key}px`;

    bars[i].style.background = "#00ffcc";
  }

  for (let bar of bars) {
    bar.style.background = "green";
  }
}

generateArray();

