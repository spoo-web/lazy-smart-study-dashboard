const timer = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const scoreText = document.getElementById("score");
const bestScoreText = document.getElementById("bestScore");
const clickBtn = document.getElementById("clickBtn");
const backBtn = document.getElementById("backBtn");

let time = 10;
let score =0;
let bestScore = 0;;
let count;

function startTime(){
    clearInterval(count);

    time = 10;
    score = 0;

    timer.textContent = "⏱️ Time : " + time;
    scoreText.textContent = "⭐ Score : " + score;

    clickBtn.disabled = false;

    count = setInterval(()=>{
        time--;
        timer.textContent = "⏱️ Time : " + time;

        if(time <= 0){
            clearInterval(count);
            clickBtn.disabled = true;

            if( score > bestScore ){
                bestScore = score;
                bestScoreText.textContent = "🏆 Best Score : " + bestScore;
            }
            alert("🎉 Game Over!");
        }
    }, 1000);
}

clickBtn.addEventListener("click", ()=>{
    if(time > 0){
        score++;
        scoreText.textContent = "⭐ Score : " + score;
    }
});

startBtn.addEventListener("click", startTime);

backBtn.addEventListener("click" , ()=>{
    window.location.href = "../../index.html";
});