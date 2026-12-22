let turn = "O";
let count = 0;

let columns = document.querySelectorAll(".columns");
let fullBox = document.querySelector("#Full-Box");
let hidden = document.querySelector(".hidden");
let winnerAnnouncement = document.querySelector("#winnerAnnouncement");
let winnerContainer = document.querySelector("#winner-container");

columns.forEach((col) => {
  col.addEventListener("click", (e) => {
    if (e.target.innerText !== "") {
      return;
    }

    e.target.innerText = turn;

    if (turn === "O") {
      turn = "X";
    } else {
      turn = "O";
    }

    count++;

    let winner = checkWinner();

    if (count === 9 && !winner) {
      gameDraw();
    }
  });
});

let refreshBtn = document.querySelector("#refresh-btn");

refreshBtn.addEventListener("click", () => {
  columns.forEach((col) => {
    col.innerText = "";
    if (col.classList.contains("hidden")) {
      col.classList.remove("hidden");
        winnerContainer.classList.add("hidden");
        fullBox.classList.remove("hidden");
    }
    turn = "O";
    count = 0;
  });
});


let body = document.querySelector("body");
let themeMode = document.querySelector("#theme-mode");

let currTheme = "light";
themeMode.addEventListener("click", () => {
  if (currTheme === "light") {
    body.style.backgroundColor = "#450920";
    columns.forEach((col) => {
      col.style.color = "#A53860";
      col.style.borderColor = "#FFA5AB";
    });
    fullBox.style.borderColor = "#DA627D";
    refreshBtn.style.color = "#DA627D";
    refreshBtn.style.backgroundColor = "#A53860";
    refreshBtn.style.borderColor = "#DA627D";
    themeMode.style.backgroundColor = "#A53860";
    themeMode.style.color = "#DA627D";
    themeMode.style.borderColor = "#DA627D";
    winnerContainer.style.color = "#DA627D";
    currTheme = "dark";
  } else {
    body.style.backgroundColor = "#F2E8CF";
    columns.forEach((col) => {
      col.style.color = "#A7C957";
      col.style.borderColor = "#386641";
    });
    fullBox.style.borderColor = "#BC4749";
    refreshBtn.style.color = "#BC4749";
    refreshBtn.style.backgroundColor = "#A7C957";
    refreshBtn.style.borderColor = "#BC4749";
    themeMode.style.backgroundColor = "#A7C957";
    themeMode.style.color = "#BC4749";
    themeMode.style.borderColor = "#BC4749";
     winnerContainer.style.color = "#BC4749";
    currTheme = "light";
  }
});




// winner Announcement system

let winPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const checkWinner = () => {
  for (let pattern of winPattern) {
    let pos1Val = columns[pattern[0]].innerText;
    let pos2Val = columns[pattern[1]].innerText;
    let pos3Val = columns[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos1Val === pos3Val) {
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

const showWinner = (winner) => {
  winnerAnnouncement.innerText = `Congratulations! The winner is ${winner}`;
  winnerContainer.classList.remove("hidden");
  columns.forEach((col) => {
    col.classList.add("hidden");
  });
  fullBox.classList.add("hidden");
};




// Game Draw

const gameDraw = () => {
  winnerAnnouncement.innerText = `The Game was DRAW`;
  winnerContainer.classList.remove("hidden");
  columns.forEach((col) => {
    col.classList.add("hidden");
  });
  fullBox.classList.add("hidden");
};
