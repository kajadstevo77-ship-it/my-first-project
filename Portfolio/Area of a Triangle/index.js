const triangleForm = document.getElementById("triangle-form");
const triangleResult = document.getElementById("result");

function CalculateTriangle() {

    const Base = parseFloat(triangleForm.elements["b"].value);
    const Height = parseFloat(triangleForm.elements["h"].value);

    if (isNaN(Base) || isNaN(Height)) {
        alert("Please fill up the input fields.");
    } else {
        const areaOfATriangle = (Base * Height) / 2;
        triangleResult.innerHTML =
            `The area of a triangle is ${areaOfATriangle.toFixed(2)}`;
    }

}



const trapeziumForm = document.getElementById("trapezium-form");
const trapeziumResult = document.getElementById("trapeziumResult");

function CalculateTrapezium() {

    const Base1 = parseFloat(trapeziumForm.elements["b1"].value);
    const Base2 = parseFloat(trapeziumForm.elements["b2"].value);
    const Height = parseFloat(trapeziumForm.elements["h"].value);

    if (isNaN(Base1) || isNaN(Base2) || isNaN(Height)) {
        alert("Please fill up the input fields.");
    } else {
        const areaOfATrapezium = ((Base1 + Base2) * Height) / 2;
        trapeziumResult.innerHTML =
            `The area of a trapezium is ${areaOfATrapezium.toFixed(2)}`;
    }

}


const circleForm = document.getElementById("circle-form");
const circleResult = document.getElementById("circleResult");

function CalculateCircle() {

    const Radius = parseFloat(circleForm.elements["r"].value);
    if (isNaN(Radius)) {
        alert("Please fill up the input fields.");
    } else {
        const areaOfACircle = Math.PI * Radius * Radius;
        circleResult.innerHTML =
            `The area of a circle is ${areaOfACircle.toFixed(2)}`;
    }

}


const pentagonForm = document.getElementById("pentagon-form");
const pentagonResult = document.getElementById("pentagonResult");

function CalculatePentagon() {

    const Side = parseFloat(pentagonForm.elements["s"].value);
    if (isNaN(Side)) {
        alert("Please, fill up the input fields.");
    } else {
        const areaOfAPentagon = (5 * Side * Side) / (4 * Math.tan(Math.PI / 5));
        pentagonResult.innerHTML = `The area of a pentagon is ${areaOfAPentagon.toFixed(2)}`;  
    }
}


const decagonForm = document.getElementById("decagon-form");
const decagonResult = document.getElementById("decagonResult");

function CalculateDecagon() {
    const Side = parseFloat(decagonForm.elements["s"].value);
    if (isNaN(Side)) {
        alert("Please, fill up the input fields.");
    } else {
        const areaOfADecagon = (5 * Math.pow(Side, 2)) / (2 * Math.tan(Math.PI / 10));
        decagonResult.innerHTML = `The area of a decagon is ${areaOfADecagon.toFixed(2)}`;
    }
}



