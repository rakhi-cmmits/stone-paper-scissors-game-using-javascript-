let user=document.querySelector("#userscore");
let comp=document.querySelector("#compscore");
let rock=document.querySelector("#rock")
let paper=document.querySelector("#paper")
let scissor=document.querySelector("#scissor")
let msg=document.querySelector(".msg")
let userscore=0;
let compscore=0;
function compResponse()
{
    let choices=['rock','paper','scissor'];
    let val = Math.floor(Math.random() * 3); 
    return choices[val];
}
function playgame(userchoice){
    let compchoice=compResponse();
    if(userchoice==compchoice)
    {
        console.log("you draw");
        msg.innerText="draw game";
        msg.style.backgroundColor="blue";
        
    }
    else if(userchoice=="scissor" && compchoice=="paper" ||
        userchoice=="paper" && compchoice=="scissor" ||
        userchoice=="rock" && compchoice=="paper"
    )
    {
        userscore++;
        user.innerText=userscore;

        console.log('you win');
        msg.innerText="you won.";
        msg.style.backgroundColor="green";

    }
    else{
        compscore++;
        comp.innerText=compscore;
        console.log("comp win.")
        msg.innerText="comp won.";
        msg.style.backgroundColor="red";
    }

}
rock.addEventListener("click",()=>{
    console.log("you are choose rock.")
    playgame("rock");
})
paper.addEventListener("click",()=>{
    console.log("you are choose paper.")
     playgame("paper");
})
scissor.addEventListener("click",()=>{
    console.log("you are choose scissor.")
     playgame("scissor");
})