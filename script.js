let body = document.querySelector("body");
let left = document.querySelector("#first-side");
let right = document.querySelector("#second-side");
let firstPlayerScore = document.querySelector("#first-player-score");
let secondPlayerScore = document.querySelector("#second-player-score");
let startButton = document.querySelector("#start-game-button");
let rollButton = document.querySelector("#roll-dice-button");
let holdButton = document.querySelector("#hold-button");
let img = document.querySelector("#img");
let turn = "first";
let imagesSRC = ["img/one.png" , "img/two.png" , "img/three.png" ,
    "img/four.png","img/five.png","img/six.png"];
let numberOfDice = 0;
body.addEventListener("keydown" , (event) => {
    if(event.key === "c")
        numberOfDice = -1
});

function startRolling(){
    turn = "first";
    firstPlayerScore.textContent = "0";
    secondPlayerScore.textContent = "0";
    document.querySelector(`#first-player-temp-score`).textContent = "0";
    document.querySelector(`#second-player-temp-score`).textContent = "0";
    img.style.transform = "scale(0)";
    numberOfDice = 0;
    left.style.backgroundColor = "#287313";
    right.style.backgroundColor = "#73ff0f";
    holdButton.disabled = false;
    rollButton.disabled = false;
}

function roll(){
    if(numberOfDice === -1){
        img.src = imagesSRC[0];
        document.querySelector(`#${turn}-player-temp-score`).textContent = "0";
        turn = turn === "first" ? "second" : "first";
        changColor();
    }else{
        let temp = Math.floor(Math.random() * 6);
        img.src = imagesSRC[temp];
        if(temp === 0){
            document.querySelector(`#${turn}-player-temp-score`).textContent = "0";
            turn = turn === "first" ? "second" : "first";
            changColor();
        }else{
            document.querySelector(`#${turn}-player-temp-score`).textContent =
                String(+ document.querySelector(`#${turn}-player-temp-score`).textContent  + temp + 1) ;
        }
    }
    numberOfDice = 0;
    img.style.display = "inline-block"
    img.style.transform = "scale(1.5)";
    setTimeout(() => {
        img.style.transform = "scale(1)";
    } , 400)
}

function hold(){
    document.querySelector(`#${turn}-player-score`).textContent =String(+document.querySelector(`#${turn}-player-score`).textContent +
        +document.querySelector(`#${turn}-player-temp-score`).textContent);
    document.querySelector(`#${turn}-player-temp-score`).textContent = "0";
    if(+document.querySelector(`#${turn}-player-score`).textContent > 50){
        document.querySelector(`#${turn}-side`).style.backgroundColor = "#0eb1d5";
        holdButton.disabled = true;
        rollButton.disabled = true;
        return;
    }
    turn = turn === "first" ? "second" : "first";
    changColor();
}

function changColor(){
    if(turn === "second"){
        left.style.backgroundColor = "#73ff0f";
        right.style.backgroundColor = "#287313";
    }else{
        left.style.backgroundColor = "#287313";
        right.style.backgroundColor = "#73ff0f";
    }
}
rollButton.addEventListener("click" , roll);
holdButton.addEventListener("click" , hold);
startButton.addEventListener("click" , startRolling);

