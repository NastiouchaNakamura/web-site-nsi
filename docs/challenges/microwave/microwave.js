

function append_7() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    if (value == 0) {
        value = "7";
    } else {
        value += "7";
    }
    if (value.length <= 4) {
        display_input.value = value;
    }
}

function add_7() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    value = (parseInt(value) + 7).toString();
    if (value.length <= 4) {
        display_input.value = value;
    }
}

function substitute() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    display_input.value = value.replaceAll("7", "3");
}

function times_3() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    value = (parseInt(value) * 3).toString();
    if (value.length <= 4) {
        display_input.value = value;
    }
}

function half() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    value = (Math.floor(parseInt(value) / 2)).toString();
    if (value.length <= 4) {
        display_input.value = value;
    }
}

function octal() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    value = parseInt(value).toString(8);
    if (value.length <= 4) {
        display_input.value = value;
    }
}

function reverse() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    if (value != "0") {
        value = parseInt(value.split("").reverse().join("")).toString();
        display_input.value = value;
    }
}

function sort() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    if (value != "0") {
        value = parseInt(value.split("").sort().join("")).toString();
        display_input.value = value;
    }
}

function backspace() {
    let display_input = document.getElementById("microwave_display");
    let value = display_input.value;
    if (value.length == 1) {
        value = 0;
    } else {
        value = value.substring(0, value.length - 1);
    }
    display_input.value = value;
}


