let boxes=document.querySelectorAll(".box");
let resetBtn =document.querySelector("#reset-btn");
let newGameBtn =document.querySelector("#new-game");
let msgContainer =document.querySelector(".msgcontainer");
let msg=document.querySelector("#msg");

let turnO =true;
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText ="o";
            turnO= false;
        }else{
            box.innerText="x";
            turnO =true;
        }
        box.disabled = true;

        checkwinner();
    });
});

const disableBoxes = () => {
    for (let box of boxes){
        box.disabled = true;
    }
};

const enableboxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};    



const showwinner = (winner) => {
    msg.innerText= `congraglutions,winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkwinner = () => {
    for(let pattern of winpatterns){
         let pos1val =boxes[pattern[0]].innerText;
         let pos2val =boxes[pattern[1]].innerText;
         let pos3val =boxes[pattern[2]].innerText;

         if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("winner",pos1val);
                showwinner(pos1val);
            }
         }
    }
};

const resetGame = () => {
        turnO = true;
        enableboxes();
        msgContainer.classList.add("hide");
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);