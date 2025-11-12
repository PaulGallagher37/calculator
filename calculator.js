

const display = document.getElementById("display");



function clearScreen() {
    display.value = "";
};



function appendToDisplay(input) {
    display.value += input;
};



function calculate(input) {
    if (input){
        display.value = eval(display.value);
    } else {
        display.value = "Error"
    }
    
};