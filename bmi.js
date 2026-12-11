function calculateBMI() {
    let weight = Number(document.getElementById("weight").value);
    let feet = Number(document.getElementById("feet").value);
    let inches = Number(document.getElementById("inches").value) || 0;

    if (!weight || (!feet && !inches)) {
        alert("Please fill all fields");
        return;
    }

    let height = (feet * 12) + inches;
    let bmi = (weight * 703) / (height * height);

    document.getElementById("bmiValue").innerHTML = bmi.toFixed(2);

    let status = "";
    if (bmi < 18.5) {
        status = "Underweight";
    } else if (bmi < 24.9) {
        status = "Normal";
    } else if (bmi < 29.9) {
        status = "Overweight";
    } else {
        status = "Obese";
    }

    document.getElementById("bmiStatus").innerHTML = status;
}