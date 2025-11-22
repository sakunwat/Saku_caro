function calculateBMR() {
    let w = parseFloat(document.getElementById("weight").value);
    let h = parseFloat(document.getElementById("height").value);
    let a = parseFloat(document.getElementById("age").value);

    const gen = document.getElementById("gender").value;

    let bmr;

    if (gen === "male") {
        bmr = 88.362 + (13.397 * w) + (4.799 * h) - (5.677 * a);
    } else {
        bmr = 447.593 + (9.247 * w) + (3.098 * h) - (4.330 * a);
    }

    document.getElementById("result").innerHTML = `BMR = ${Math.round(bmr)}`;
}

function cleardisplay() {
    document.getElementById("result").innerHTML = ``;
}