
//const openthat = document.getElementById("test")
//openthat.showModal()
let x;
let y;
document.getElementById("button").onclick =
function numSum() {
    x = Math.floor(Math.random() * 20) + 1
    y = Math.floor(Math.random() * 20) + 1

    document.getElementById("question").innerHTML = "What is the solution?";
    document.getElementById("hi").innerHTML = x;
    document.getElementById("hi").innerHTML += " + ";
    document.getElementById("hi").innerHTML += y;
    document.getElementById("hi").innerHTML += " = "
}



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