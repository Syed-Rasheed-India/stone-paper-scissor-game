let choices = document.querySelectorAll(".img-choice");
let result = document.querySelector("#play");
let userCountChange  = document.querySelector("#user");
let CompCountChange  = document.querySelector("#computer");
let userCount = 0;
let comCount = 0;
let userWin = true;
let generateRandom = ()=>{
    let gameChoice = ["rock","paper","scissors"];
    let optIdx = Math.floor(Math.random()*3);
    return gameChoice[optIdx];
}

let drawGame = ()=>{
    result.innerText = "The Game Is Draw !!! Play Again ✌️ "
    result.style.backgroundColor = "#F98948";
}

let userWinDecide = (userWin) =>{
    if(userWin==false){
        result.innerText = "You Lose !!! 👎 "
        result.style.backgroundColor = "red";
        comCount++;
        CompCountChange.innerText = comCount;

    }else{
        result.innerText = "You Win !!! 👍 "
        result.style.backgroundColor = "green";
        userCount++;
        userCountChange.innerText = userCount;
    }
}

let gameResult = (userChoice,compChoice) =>{
    if(userChoice===compChoice){
        drawGame();
    }
    
    else{
        
        if(userChoice==="paper"){
            //comp ---> sci,stone
            userWin = compChoice==="scissors" ? false : true;
        }else if(userChoice==="scissors"){
            //comp--->paper,stone
            userWin = compChoice==="paper" ? true :false;
        }else if(userChoice === "rock"){
            //comp ---> paper,scissors
            userWin = compChoice ==="paper" ? false : true;
        }
        userWinDecide(userWin);
    }
    
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice = choice.getAttribute("id");
        const compChoice = generateRandom();
        gameResult(userChoice,compChoice);
    })
})