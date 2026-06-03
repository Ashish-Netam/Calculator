const display = document.getElementById("display");

function appendValue(value){

    const lastChar = display.value.slice(-1);

    // Prevent multiple operators
    if(
        ['+', '-', '*', '/', '%'].includes(lastChar) &&
        ['+', '-', '*', '/', '%'].includes(value)
    ){
        return;
    }

    // Prevent multiple decimal points in one number
    let parts = display.value.split(/[\+\-\*\/%]/);
    let currentPart = parts[parts.length - 1];

    if(value === '.' && currentPart.includes('.')){
        return;
    }

    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0, -1);
}

function calculate(){

    try{

        if(display.value === ""){
            return;
        }

        let expression = display.value;

        let result = eval(expression);

        // Prevent Infinity result
        if(result === Infinity || result === -Infinity){
            display.value = "Cannot divide by 0";
            return;
        }

        // Limit long decimal values
        display.value = parseFloat(result.toFixed(10));

    }
    catch(error){
        display.value = "Error";
    }
}