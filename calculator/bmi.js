 function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;
  const result = document.getElementById("result");

  if (weight > 0 && height > 0) {
    const bmi = (weight / (height * height)).toFixed(2);
    let status = "";

    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 24.9) status = "Normal";
    else if (bmi < 29.9) status = "Overweight";
    else status = "Obese";

    result.innerHTML = `Your BMI is <b>${bmi}</b> (${status})`;
  } else {
    result.innerHTML = "Please enter valid values!";
  }
}
