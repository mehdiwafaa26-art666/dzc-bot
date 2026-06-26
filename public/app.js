let coins = 0;

document.getElementById("tap").onclick = function () {
  coins++;
  document.getElementById("coins").innerText = coins;
};
