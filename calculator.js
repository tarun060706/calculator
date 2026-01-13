let currentDisplay ="";
document.querySelector("#display").value = currentDisplay;

function press(value) {
    currentDisplay=currentDisplay+value;
    document.querySelector("#display").value = currentDisplay;
}

function clearDisplay() {
    currentDisplay = "";
    document.querySelector("#display").value = currentDisplay;
}


function calculator() {
    let result = eval(currentDisplay);
    currentDisplay = result;
    document.querySelector("#display").value = currentDisplay;
}

function cut() {
    currentDisplay = currentDisplay.slice(0,-1);
     document.querySelector("#display").value = currentDisplay;
}