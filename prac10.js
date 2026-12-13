// problem : Create a variable bmi (number). If it is less than 18.5, print "Underweight". If it is between 18.5 and 24.9, print "Normal weight". If it is between 25 and 29.9, print "Overweight". If it is 30 or above, print "Obese".

let bmi = 25;
if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi >= 18.5 && bmi < 25) {
    console.log("Normal weight");
} else if (bmi >= 25 && bmi < 30) {
    console.log("Overweight");
} else {
    console.log("Obese");
}