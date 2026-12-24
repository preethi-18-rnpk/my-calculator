

let display = document.getElementById("display");

/**
 * @param {string} value
 */
window.appendValue = function(value) {
    display.value += value;
};

window.clearDisplay = function() {
    display.value = "";
};

window.deleteLast = function() {
    display.value = display.value.slice(0, -1);
};

window.calculate = function() {
    try {
        let expression = display.value;

        expression = expression.replace(/\^/g, "**");

        expression = expression.replace(/sin\(/g, "Math.sin(Math.PI/180*");
        expression = expression.replace(/cos\(/g, "Math.cos(Math.PI/180*");
        expression = expression.replace(/tan\(/g, "Math.tan(Math.PI/180*");

        expression = expression.replace(/log\(/g, "Math.log10(");
        expression = expression.replace(/ln\(/g, "Math.log(");
        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");

        display.value = Function(
            '"use strict"; return (' + expression + ')'
        )();

    } catch (error) {
        display.value = "Error";
    }
};
