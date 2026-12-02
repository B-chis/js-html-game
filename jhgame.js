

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


/*//let x;
let y;

function solutionNums() {
    x = Math.random();
    y = Math.random();
}
console.log(x + y)*/