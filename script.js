const btn = document.getElementById("startBtn");
const dashboard = document.getElementById("dashboard");
const login = document.getElementById("login");
const loginSection = document.getElementById("loginSec");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const enterBtn = document.getElementById("EnterBtn");
const strBtn = document.getElementById("strBtn");
const head = document.getElementById("head");
const studyPlan = document.getElementById("studyPlan");
const topicInput = document.getElementById("text");
const saveBtn = document.getElementById("textBtn");
const showTopic = document.getElementById("showTopic");
const goal = document.getElementById("goal");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const crtTime = document.getElementById("crtTime");
const starTime = document.getElementById("starTime");
const pauseTime = document.getElementById("pauseTime");
const resetTime = document.getElementById("resetTime");
const showNote = document.getElementById("showNote");
const saveNote = document.getElementById("saveNote");
const hideNote = document.getElementById("hideNote");
const closeNote = document.getElementById("closeNote");
const showtext = document.getElementById("showtext");
const trashtext = document.getElementById("trashtext");
const hideTxt = document.getElementById("hideTxt");
const clickGame = document.getElementById("clickGame");
const rpsGame = document.getElementById("rpsGame");
const tttGame = document.getElementById("tttGame");
const searchUser = document.getElementById("searchUser");
const goggleBtn = document.getElementById("goggleBtn");
const youtubebtn = document.getElementById("youtubebtn");
const mdnBtn = document.getElementById("mdnBtn");

btn.addEventListener("click", () => {
    dashboard.scrollIntoView({
        behavior: "smooth"
    });
});

login.addEventListener("click", function (event) {
    event.preventDefault();

    login.style.display = "none";
    loginSection.style.display = "flex";
})

enterBtn.addEventListener("click", function (event) {
    event.preventDefault();

    if (email.value === "" || password.value === "") {
        alert("Please enter your email and password!");
        return;
    }

    loginSection.style.display = "none";
    login.style.display = "block";
});

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        this.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        password.type = "password";
        this.classList.replace("fa-eye-slash", "fa-eye");
    }

});

strBtn.addEventListener("click", () => {
    head.style.display = "none";
    studyPlan.style.display = "block";
})

saveBtn.addEventListener("click", function () {
    showTopic.innerText = topicInput.value;
    showTopic.style.color = "black";
})

addBtn.addEventListener("click", function () {

    if (taskInput.value.trim() === "") {
        alert("Enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.innerText = taskInput.value;

    taskList.appendChild(li);

    if (taskList.children.length >= 5) {
        taskList.style.fontSize = "14px";
    } else {
        taskList.style.fontSize = "18px";
    }
    taskInput.value = "";

});

let time = 25 * 60;
let interval;

function updateTime() {
    let min = Math.floor(time / 60);
    let sec = time % 60;

    crtTime.innerText = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

starTime.addEventListener("click", () => {
    if (interval) return;

    interval = setInterval(() => {
        if (time > 0) {
            time--;
            updateTime();
        } else {
            clearInterval(interval);
            interval = null;
            alert("🎉 Time's Up!")
        }
    }, 1000);
});

pauseTime.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
});

resetTime.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    time = 25 * 60;
    updateTime();
});

updateTime();

saveNote.addEventListener("click", () => {

    hideNote.style.display = "block";
    hideTxt.value = showtext.value;
    document.getElementById("dashboard").classList.add("blur");

});


closeNote.addEventListener("click", () => {

    hideNote.style.display = "none";
    document.getElementById("dashboard").classList.remove("blur");

});

trashtext.addEventListener("click", () => {

    showtext.value = "";
    hideTxt.value = "";
    hideNote.style.display = "none";
    document.getElementById("dashboard").classList.remove("blur");

});

clickGame.addEventListener("click", () => {
    window.location.href = "Games/clickGame/index.html";
});

rpsGame.addEventListener("click", () => {
    window.location.href = "Games/RockPaperScissorGame/index.html";
});

tttGame.addEventListener("click", () => {
    window.location.href = "Games/TicTocToeGame/index.html";
});

goggleBtn.addEventListener("click" , ()=>{
    const topic = searchUser.value.trim();

    if(topic === ""){
        alert("Please enter topic!");
        return;
    }

    window.open(
        "https://www.google.com/search?q=" + encodeURIComponent(topic),
        "_blank"
    )
});

youtubebtn.addEventListener("click" , ()=>{
    const topic = searchUser.value.trim();

    if(topic === ""){
        alert("Please enter topic!");
        return;
    }

    window.open(
        "https://www.youtube.com/results?search_query=" + encodeURIComponent(topic),
        "_blank"
    )

});

mdnBtn.addEventListener("click" , ()=>{
    const topic = searchUser.value.trim();

    if(topic === ""){
        alert("Please enter topic!");
        return;
    }

    window.open(
        "https://developer.mozilla.org/en-US/search?q=" + encodeURIComponent(topic),
        "_blank"
    )
})