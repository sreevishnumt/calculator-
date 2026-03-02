let result=document.getElementById("result");

function appendValue(value){
    result.innerHTML +=value;
}
document.getElementById("num0").onclick=()=>appendValue("0");
document.getElementById("num1").onclick=()=>appendValue("1");
document.getElementById("num2").onclick=()=>appendValue("2");
document.getElementById("num3").onclick=()=>appendValue("3");
document.getElementById("num4").onclick=()=>appendValue("4");
document.getElementById("num5").onclick=()=>appendValue("5");
document.getElementById("num6").onclick=()=>appendValue("6");
document.getElementById("num7").onclick=()=>appendValue("7");
document.getElementById("num8").onclick=()=>appendValue("8");
document.getElementById("num9").onclick=()=>appendValue("9");

document.getElementById("sum").onclick = () => appendValue("+");
document.getElementById("min").onclick = () => appendValue("-");
document.getElementById("mul").onclick = () => appendValue("*");
document.getElementById("div").onclick = () => appendValue("/");
document.getElementById("mod").onclick = () => appendValue("%");
document.getElementById("flot").onclick = () => appendValue(".");

// Equal button
document.getElementById("equ").onclick = () => {
    try {
        result.innerText = eval(result.innerText);
    } catch {
        result.innerText = "Error";
    }
};
// Backspace button
document.getElementById("back").onclick = () => {
    result.innerText = result.innerText.slice(0, -1);
};

// Clear button (C)
document.getElementById("clear").onclick = () => {
    result.innerText = "";
};

// Clear All (CA)
document.getElementById("clearAll").onclick = () => {
    result.innerText = "";
};
