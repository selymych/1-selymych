let counDisplay = document.getElementById("count")
let increasebtn = document.getElementById("increase")
let descreasebtn = document.getElementById("descrease")
let resetbtn = document.getElementById("reset")
let multiplybtn = document.getElementById("multiply")

value = 0;

function abbnumber() {
    value++;
    counDisplay.innerHTML = value
}
increasebtn.onclick = abbnumber

function removenumber() {
    if(value > 0){
         value--;
    counDisplay.innerHTML = value
    }
}
decreasebtn.onclick = removenumber

function resetnumber() {
    value = 0;
    couDisplay.innerHTML = value
}
resetbtn.onclick = resetnumber

function multi () {
    let num = promt("san jaz")
    value *= num
    counDisplay.innerHTML =value
}
multiplybtn.onclick = multi