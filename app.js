/** @type {HTMLButtonElement} */
let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector("#reset")
let newGameBtn = document.querySelector("#newBtn")
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")


let turnO = true;
const winPatterns = [
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
]


// Showing the Winner 
const showWinner = (winner) => {
    disableBoxes();
    msg.innerText = winner + " is the winner 🥳"
    msgContainer.classList.remove("hide");
}

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    } 
}   
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}
boxes.forEach(function(box){
    box.addEventListener("click",function(){
        console.log("Box was clicked")
        if(turnO==true){
            box.textContent = "O";
            turnO = false;
        }
        else{
            box.textContent = "X";
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    })
})

function checkWinner(){
    for(let  pattern of winPatterns){
        // console.log(pattern[0],pattern[1],pattern[2])
        // console.log(boxes[pattern[0]],boxes[pattern[1]],boxes[pattern[2]])
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
        // Empty boxes
        if(pos1=="" || pos2=="" || pos3==""){
            continue;
        }
        if(pos1==pos2 && pos2==pos3){
            showWinner(pos1);
            break;
        } 
    }
    if ([...boxes].every(box => box.textContent !== "")){
        disableBoxes();
        msg.innerText = "It's a draw 🤝";
        msgContainer.classList.remove("hide");
    }
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
