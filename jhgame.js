
//const openthat = document.getElementById("test")
//openthat.showModal()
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

   

//   const usrEqAns = document.getElementById("ans");
// const usrEqSubmit = document.getElementById("sumbitted");
// usrEqSubmit.addEventListener("click", () => {
//     const compare = usrEqAns.value; 
//     document.getElementById("yo").innerHTML += compare 

//     if(usrEqAns.value != eqAns) {
//             return document.getElementById("wrong").showModal();
//         } else {
//             return document.getElementById("correct").showModal();
//         }
// });

    //return x + y;
    //return eqAns = x + y;
    //thie was added
    //return eqAns;
    //so was the closing bracket
}

 ///This line i being added to test somethimg
let timer = 31;
setInterval(() => {
    do {timer-- +1;
    document.getElementById("numbers").innerHTML = timer;
    document.getElementById("numbers").style.float = "right";
    } while (timer < 0);
},1000);
////added line above
//eqAns = console.log(numSum());
/*
    document.getElementById("question").innerHTML = "What is the solution?";
    document.getElementById("equation").innerHTML = x;
    document.getElementById("equation").innerHTML += " + ";
    document.getElementById("equation").innerHTML += y;
    document.getElementById("equation").innerHTML += " = "
*/
    //eqAns = (x + y);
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
});

//const arr1 = ["...", "play", "Jeopardy", "!"];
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

// }
// ,1000);
////////THIS IT THE TIMER CREATED BELOW
// let timer = 31;
// setInterval(() => {
//     do {timer-- +1;
//     document.getElementById("numbers").innerHTML = timer;
//     } while (timer < 0);
// },1000);

// let timer = 30;
// setInterval(() => {
//     while (timer > 0) {
//         timer--;
//     document.getElementById("numbers").innerHTML = timer;
// },1000);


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




//}
//commeting out to CHECK SAVE THIS CODE
   // function checkEqAns() = {
        // if(usrEqAns.value === eqAns) {
        //     document.getElementById("correct").showModal();
        // } else {
        //     document.getElementById("wrong").showModal();
        // }
        
   // }

//function showEqAns() { 
   // numSum();

    //console.log(eqAns);
    //eqAns = numSum(x + y);
    //SAVE THE BOTTOM CODE!!
    //document.getElementById("correctEqA").innerHTML += eqAns;
//}
//numSum();
//showEqAns();
//showEqAns.insertAdjacentText(eqAns);
/*async function answersthe() {
    const ansq = await numSum();
    numSum 
    document.getElementById("yo").innerHTML += "bro"
}
//numSum(x + y);
//set and if else statemen that sends an alert if the answer is wrong/right from input


/*const form = document.getElementById("dialog")

document.getElementById("submitted").onclick = 
function resulted() {
const answer = document.createElement("dialog");
answer.textContent = "Correct"
const container = document.getElementById("submitted");
container.target.after(answer);
}
//somehow retrieve the input from user
//const userInner = document.getElementById("ans");
//const theirAns = input.value;
//console.log(input.value);

/*const closethat = document.getElementById("test")
closethat.close()





/*
let x;
let y;

document.getElementById("es").onclick = 
function numSum() {
    x = Math.floor(Math.random() * 20) + 1
    y = Math.floor(Math.random() * 20) + 1

    document.getElementById("question").innerHTML = "What is the solution?";
    document.getElementById("hi").innerHTML = x;
    document.getElementById("hi").innerHTML += " + ";
    document.getElementById("hi").innerHTML += y;
    document.getElementById("hi").innerHTML += " = "
}

/* ORIGINAL CODE THAT PUTS THE THINGY
let x;
let y;


document.getElementById("es").onclick = 
function numSum() {
    x = Math.floor(Math.random() * 20) + 1
    y = Math.floor(Math.random() * 20) + 1

    document.getElementById("question").innerHTML = "What is the solution?";
    document.getElementById("hi").innerHTML = x;
    document.getElementById("hi").innerHTML += " + ";
    document.getElementById("hi").innerHTML += y;
    document.getElementById("hi").innerHTML += " = "

/*function sumImput(){
    const ansImput = document.createElement("input");
    ansImput.setAttribute("type", "number");
    document.appendChild(ansImput);
}

}

const diatest = document.getElementById("mtest");
const closebutt = document.getElementById("close");

closebutt.addEventListener('click', () => {
    diatest.show();
});


//let x;
let y;

function solutionNums() {
    x = Math.random();
    y = Math.random();
}
console.log(x + y)*/