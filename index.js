const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        let result = eval(display.value);

        if (!isFinite(result)) {
            display.value = "error";
        } else {
            display.value = result;
        }

    } catch(error){
        display.value = "error";
    }
}

document.addEventListener("keydown", function (e) {
    const key = e.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        appendToDisplay(key);
    }

    else if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});
