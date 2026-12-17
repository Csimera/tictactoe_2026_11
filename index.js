let jatekter = document.getElementsByClassName("jatekter");
let kiiras = document.getElementsByClassName("kiiras");
let kovetkezo = "X";
let jatek = true;
let tele = 0

function init() {
  let htmlKod = ``;
  for (let i = 0; i < 9; i++) {
    htmlKod += `<div class="elem" id="${i + 1}"></div>`;
  }
  jatekter[0].insertAdjacentHTML("beforeend", htmlKod);
}

init();

const gombok = document.getElementsByClassName("elem");
for (let i = 0; i < gombok.length; i++) {
  gombok[i].addEventListener("click", gomb);
}

function gomb(event) {
  if (jatek == false) {
    return;
  }
  if (kovetkezo == "X") {
    if (gombok[event.target.id - 1].innerHTML == "") {
      gombok[event.target.id - 1].innerHTML = `<p>X</p>`;
      kovetkezo = "O";
    }
  }
  if (kovetkezo == "O") {
    if (gombok[event.target.id - 1].innerHTML == "") {
      gombok[event.target.id - 1].innerHTML = `<p>O</p>`;
      kovetkezo = "X";
    }
  }
  tele++
  ellenorzes();
}

function ellenorzes() {
  if (jatek == true) {
    if (
      gombok[0].innerHTML != "" &&
      gombok[0].innerHTML == gombok[1].innerHTML &&
      gombok[1].innerHTML == gombok[2].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[0].innerText + " nyert!";
    }
    if (
      gombok[3].innerHTML != "" &&
      gombok[3].innerHTML == gombok[4].innerHTML &&
      gombok[4].innerHTML == gombok[5].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[3].innerText + " nyert!";
    }
    if (
      gombok[6].innerHTML != "" &&
      gombok[6].innerHTML == gombok[7].innerHTML &&
      gombok[7].innerHTML == gombok[8].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[6].innerText + " nyert!";
    }

    if (
      gombok[0].innerHTML != "" &&
      gombok[0].innerHTML == gombok[3].innerHTML &&
      gombok[3].innerHTML == gombok[6].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[0].innerText + " nyert!";
    }
    if (
      gombok[1].innerHTML != "" &&
      gombok[1].innerHTML == gombok[4].innerHTML &&
      gombok[4].innerHTML == gombok[7].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[1].innerText + " nyert!";
    }
    if (
      gombok[2].innerHTML != "" &&
      gombok[2].innerHTML == gombok[5].innerHTML &&
      gombok[5].innerHTML == gombok[8].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[2].innerText + " nyert!";
    }

    if (
      gombok[0].innerHTML != "" &&
      gombok[0].innerHTML == gombok[4].innerHTML &&
      gombok[4].innerHTML == gombok[8].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[0].innerText + " nyert!";
    }
    if (
      gombok[2].innerHTML != "" &&
      gombok[2].innerHTML == gombok[4].innerHTML &&
      gombok[4].innerHTML == gombok[6].innerHTML
    ) {
      kiiras[0].innerHTML = gombok[2].innerText + " nyert!";
    }
  }
  if (tele == 9){
    kiiras[0].innerHTML = "Döntetlen!";
  }
  if (kiiras[0].innerHTML != "") {
    jatek = false;
    kiiras[0].insertAdjacentHTML(
      "beforeend",
      `<button type="button" id="reset">Újraindítás</button>`,
    );
    let torlesgomb = document.getElementById("reset");
    torlesgomb.addEventListener("click", torles);
  }
}

function torles() {
  kovetkezo = "X";
  jatek = true;
  tele = 0
  kiiras[0].innerHTML = "";
  for (let i = 0; i < gombok.length; i++) {
    gombok[i].innerHTML = "";
  }
}
