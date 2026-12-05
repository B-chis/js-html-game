

let x;
let y;
let eqAns;
document.getElementById("eqportion").onclick =
function numSum() {
    x = Math.floor(Math.random() * 20) + 1
    y = Math.floor(Math.random() * 20) + 1
    eqAns = x + y;
    document.getElementById("correctEqA").innerHTML = eqAns;

    document.getElementById("question").innerHTML = "What is the solution?";
    document.getElementById("equation").innerHTML = x;
    document.getElementById("equation").innerHTML += " + ";
    document.getElementById("equation").innerHTML += y;
    document.getElementById("equation").innerHTML += " = "


    
}

 ///This line i being added to test somethimg
let timer = 31;
setInterval(() => {
    do {timer-- +1;
    document.getElementById("timer-count").innerHTML = timer;
    document.getElementById("timer-count").style.float = "right";
    } while (timer < 0);
},1000);
////added line above

//this closing bracket was deleted 
//  }
//callback the answer to the equation above
const usrEqAns = document.getElementById("ans");
const usrEqSubmit = document.getElementById("sumbitted");
usrEqSubmit.addEventListener("click", () => {
    const compare = usrEqAns.value; 
    //document.getElementById("yo").innerHTML += compare
const insertUsrAns = document.querySelectorAll('.yo');
//.innerHTML = compare
for (let i = 0; i < insertUsrAns.length; i++) {
    insertUsrAns[i].innerHTML = compare;
}



    if(usrEqAns.value != eqAns) {
            return document.getElementById("wrong").showModal();
        } else {
            return document.getElementById("correct").showModal();
        }

        //line being added
    
});

// const arr1 = ["...", "play", "Jeopardy", "!"];
// arr1.unshift("Let's");

const clickedButton = [
    [3 , 4 , 7, 8, 9, 1],
    [20, 7, 2, 8, 2, 63 ],
    [32, 92, 1, 1, 2, 7],
    [45, 2, 1, 3, 3, 0]
];
const area = document.getElementById("button-game");
area.style.display = 'grid';
area.style.gridTemplateColumns = 'repeat(6, 1fr)';
area.style.gridTemplateRows = 'repeat(4, 60px)';
const here = document.getElementById("here")
const inside = clickedButton.forEach((subArray) => {
    subArray.forEach((itemContent) => {
    const thebuttons = document.createElement('button');
    thebuttons.textContent = 'click me!';
    thebuttons.addEventListener('click', () => {
         here.innerText = itemContent;
    });
    
    area.appendChild(thebuttons);
});
});



// const ansCountdown = ["3", "2", "1"]
// // ansCountdown.push("REVEAL");
// // ansCountdown.unshift("5", "4");
// const counting = document.getElementById("numbers");
// let i = 0;
// const countIt = setinterval(() => {
//     if (i < ansCountdown.length) {
//         counting.textContent = ansCountdown[i];
//         i++;
//     } else {
//         clearInterval(countIt);
//     }




// const ran;
// function randomDate(start , end) {
    
//     const end = Date.now;
//     const start;
    
    
//     end.getTime() - start.getTime()
// }
const testDate = new Date();

const day = Math.floor(Math.random()* 30) + 1
const month = Math.floor(Math.random()* 12) + 1
const year = 

document.getElementById("tester").innerHTML += testDate;

