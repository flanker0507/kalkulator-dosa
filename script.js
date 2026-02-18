let tombol = document.querySelector(".container-tombol");
let layar = document.querySelector("#layar");

let resetLayar = false;
let tmpValue = "";
let operator = "";

function isOperatorHitung(x) {
  return x === "+" || x === "-" || x === "*" || x === "/";
}

tombol.addEventListener("click", function (e) {
  const el = e.target;

  // pastikan yang diklik benar-benar span tombol
  if (!el.classList.contains("tombol")) return;

  const nilaiTombol = el.innerText;

  // 1) CLEAR
  if (nilaiTombol === "C") {
    layar.value = "";
    resetLayar = false;
    tmpValue = "";
    operator = "";
    return;
  }

  // 2) BACKSPACE
  if (nilaiTombol === "<") {
    layar.value = layar.value.slice(0, -1);
    return;
  }

  // 3) TOMBOL "=" (HITUNG)
  if (nilaiTombol === "=") {
    if (tmpValue !== "" && operator !== "" && layar.value !== "") {
      try {
        layar.value = String(eval(tmpValue + operator + layar.value));
        tmpValue = "";
        operator = "";
        resetLayar = true; // setelah hasil, input angka baru akan mulai dari awal
      } catch {
        layar.value = "Error";
        tmpValue = "";
        operator = "";
        resetLayar = true;
      }
    }
    return;
  }

  // 4) OPERATOR HITUNG (+ - * /)
  if (isOperatorHitung(nilaiTombol)) {
    // kalau user menekan operator tanpa angka, abaikan
    if (layar.value === "") return;

    // kalau sebelumnya sudah ada operasi (chain), hitung dulu
    if (
      tmpValue !== "" &&
      operator !== "" &&
      layar.value !== "" &&
      !resetLayar
    ) {
      try {
        layar.value = String(eval(tmpValue + operator + layar.value));
      } catch {
        layar.value = "Error";
        tmpValue = "";
        operator = "";
        resetLayar = true;
        return;
      }
    }

    tmpValue = layar.value;
    operator = nilaiTombol;
    resetLayar = true; // angka berikutnya mengganti layar
    return;
  }

  // 5) TITIK DESIMAL "."
  if (nilaiTombol === ".") {
    // kalau habis operator, mulai "0."
    if (resetLayar || layar.value === "") {
      layar.value = "0.";
      resetLayar = false;
      return;
    }
    // cegah double dot
    if (layar.value.includes(".")) return;

    layar.value += ".";
    return;
  }

  // 6) ANGKA (0-9)
  if (resetLayar) {
    layar.value = nilaiTombol;
    resetLayar = false;
  } else {
    layar.value += nilaiTombol;
  }
});
