let gameSeq = [];
let userSeq = [];
let btns = ["red","green","purple","yellow"];
let started = false;
let level = 0;
let lvlIndicator = document.querySelector("h2");


document.addEventListener("keypress",function(){
    if(started==false){
        started=true;
        levelUp();
    }
});

function levelUp (){
    userSeq=[];
    level++;
    lvlIndicator.innerText = `LEVEL ${level}`;
    
    let ranIndex = Math.floor(Math.random()*3);
    let ranColor = btns[ranIndex];
    let ranbtn = document.querySelector(`.${ranColor}`);   //To access the class of color
    gameSeq.push(ranColor);
    btnFlash(ranbtn);
}

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function checkAns(idx){                    // used to check whether the sequence passed by the user is correct

    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
        setTimeout(levelUp , 1000);        
        }
    }
    else{
        lvlIndicator.innerText=`Game Over! Your Score was ${level-1}. Press any key to restart.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

function btnPress(){
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");

for(btn of allbtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    userSeq=[];
    gameSeq=[];
    level=0;
}

