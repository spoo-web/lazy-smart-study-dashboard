let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newgame = document.querySelector("#newbtn");
let msgcon = document.querySelector(".msgcon");
let msg = document.querySelector("#msg");

let turnO = true; //playerX , playerO
const win = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetgame = () => {
    turnO = true;
    enableboxes();
    msgcon.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText= "O";
            box.style.color = "blue";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "hotpink";
            turnO = true;
        }
        box.disabled = true;

        checkwin();

    });
});


const disableboxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const showwinner = (winner) => {
    msg.innerText = `Congratulations , Winner is ${winner} `;
    msgcon.classList.remove("hide");
    disableboxes();
}

const checkwin = () => {
    for (let patter of win) {
        let position1 = boxes[patter[0]].innerText;
        let position2 = boxes[patter[1]].innerText;
        let position3 = boxes[patter[2]].innerText;

        if (position1 != "" && position2 != "" && position3 != "") {
            if (position1 === position2 && position2 === position3) {
                showwinner(position1);
            }
        }
    }
}

newgame.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);


