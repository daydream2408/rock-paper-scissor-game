let userscore=0;
let compscore=0;
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
       const userchoice = choice.getAttribute("id") ;
       //console.log("choice was clicked",userchoice);
       playgame(userchoice);
    });
});

 const drawgame = ()=>{
   console.log("draw game,");
   msg.innerText="draw!";
   msg.style.backgroundColor=" #081b31";    
 };


const gencomputerchoice=()=>{
   const option = ["rock", "Paper","Scissors"];
  const randidx= Math.floor(Math.random()*2.8);
  return option[randidx];
};

const playgame=(userchoice)=>{
    //genearte user choice
  console.log("user choice = ", userchoice)
  // computer choice
  const compchoice= gencomputerchoice();
  console.log("comp choice = ", compchoice)


  if(userchoice === compchoice){
    //draw
    drawgame();
  }
  else{
    let userwin = true;
    if(userchoice ==="rock"){
        // comp choice
        userwin=  compchoice==="Paper"  ? false : true;

    }
     else if(userchoice ==="Paper"){
        // comp choice
        userwin=  compchoice==="Scissors"  ? false : true;

    }
    else{
        userwin = compchoice==="rock" ? false:true;
    }
    showwinner(userwin, userchoice, compchoice);


  }
};

const showwinner = (userwin , userchoice, compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=`${userscore}`;
        console.log("you win");
        msg.innerText=`you win! ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compscore++;
         compscorepara.innerText=`${compscore}`;
        console.log("you loose");
         msg.innerText=`you lose ${compchoice} beats ${userchoice }`;
         msg.style.backgroundColor="red";
    }
}; 

 