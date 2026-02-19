var parentdiv = document.getElementsByClassName("board")[0];
var childdiv = document.createElement("div");
var score = 0;
var gameActive = false;
var timeLeft = 20;
var gameTime = 20;
var timerInterval = null;
var gameStartTime = null;

function initGame() {
    // 清空棋盘
    parentdiv.innerHTML = '';
    score = 0;
    timeLeft = gameTime;
    gameActive = true;
    document.getElementById("score").textContent = 0;
    document.getElementById("time").textContent = timeLeft.toFixed(2);
    
    // 隐藏时间显示，直到获得第一分
    document.getElementsByClassName("time-display")[0].classList.add("hidden");
    
    // 隐藏开始和游戏结束屏幕
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("game-over-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    
    // 清除之前的计时器
    if(timerInterval) {
        clearInterval(timerInterval);
    }
    
    // 初始化棋盘
    for(var i=0; i<12 ;i++){
        var a=Math.floor(Math.random()*4);
        for(var j=0; j<4 ;j++){
            childdiv.className = "cell";
            if(a==j){
                childdiv.className+=" filled";
            }
            childdiv.id = i*4+j;
            parentdiv.appendChild(childdiv.cloneNode(true));
        }
    }
}

function updateTimer() {
    var elapsedTime = (Date.now() - gameStartTime) / 1000;
    timeLeft = gameTime - elapsedTime;
    
    if(timeLeft <= 0) {
        timeLeft = 0;
        clearInterval(timerInterval);
        if(gameActive) {
            endGame();
        }
    }
    document.getElementById("time").textContent = timeLeft.toFixed(2);
}

function endGame() {
    gameActive = false;
    clearInterval(timerInterval);
    document.getElementById("final-score").textContent = score;
    
    // 计算CPS
    var usedTime = gameTime - timeLeft;
    if(usedTime === 0) usedTime = gameTime; // 如果没有用时，则使用整个时间
    var cps = (score / usedTime).toFixed(2);
    document.getElementById("cps").textContent = cps;
    
    document.getElementById("game-over-screen").classList.remove("hidden");
}

// 开始游戏按钮
document.getElementById("start-btn").addEventListener("click", initGame);
document.getElementById("start").addEventListener("click", function(){
    document.getElementById("start").classList.add("fade-out");
    document.getElementById("background-left").classList.add("started");
    document.getElementById("background-right").classList.add("started");
    initGame();
});

// 重新开始按钮
document.getElementById("restart-btn").addEventListener("click", function(){
    gameActive = false;
    if(timerInterval) {
        clearInterval(timerInterval);
    }
    initGame();
});

document.addEventListener("keydown", function(event){
    if(!gameActive) return;
    
    if(event.key=='d'||event.key=='f'||event.key=='j'||event.key=='k'){
        console.log(event.key);
        var cells = document.getElementsByClassName("cell");
        var index;
        var flag=false;
        switch(event.key){
            case 'd': index=0; break;
            case 'f': index=1; break;
            case 'j': index=2; break;
            case 'k': index=3; break;
        }
        for(var i=0; i<4; i++){
            if(cells[i].classList.contains("filled")){
                if(i==index){
                    cells[i].classList.remove("filled");
                    console.log(index);
                    // 删除第一行
                    for(var j=3; j>=0; j--){
                        cells[j].remove();
                    }
                    var newchilddiv = document.createElement("div");
                    var a=Math.floor(Math.random()*4);
                    for(var j=0;j<4;j++){
                        newchilddiv.className = "cell";
                        if(a==j){
                            newchilddiv.className+=" filled";
                        }
                        newchilddiv.id = 48+score*4+j;
                        parentdiv.appendChild(newchilddiv.cloneNode(true));
                    }
                    score++;
                    
                    // 如果是第一分，启动计时器并显示时间
                    if(score === 1) {
                        gameStartTime = Date.now();
                        timerInterval = setInterval(updateTimer, 10);
                        document.getElementsByClassName("time-display")[0].classList.remove("hidden");
                    }
                    
                    document.getElementById("score").textContent = score;
                    break;
                }
                else{
                    if(score>0){
                        cells[index].classList.add("game-over");
                        gameActive = false;
                        clearInterval(timerInterval);
                        cells[index].addEventListener("animationend", function(){
                            endGame();
                        });
                        break;
                    }
                }
            }
        }
    }

});
