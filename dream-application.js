/*
PSEUDOCODE:
1. Ask user for their weight
2. Calculate daily macro goals based on the weight
3. Ask user for breakfast, lunch, and dinner macros 
4. Store user inputs in an array
5. Calculate total macros and calories 
6. Do the Comparation intake with goals 
*/

//1. Values, Data Types, Operations using numbers, variables, and math operations
const input = require('readline-sync');
let weight = input.questionInt("What is your weight (lbs)? ");

let proteinGoal = weight * 1.5;
let carbGoal = weight * 2;
let fatGoal = weight * 0.4;
let calorieGoal = weight * 15;

//2. Stringing Characters Together. Using string concatenation
let dailyGoals = [proteinGoal, carbGoal, fatGoal, calorieGoal];

console.log("Your daily goals: Protein: " + proteinGoal + "\tcarbs: " + carbGoal + "\tfats: " + fatGoal + "\tcalories: " + calorieGoal);

//3. Building Arrays, creating arrays to store meal data
let proteinIntake = [];
let carbIntake = [];
let fatIntake = [];
let calorieIntake = [];

let totalProtein = 0;
let totalCarbs = 0;
let totalFats = 0;
let totalCalories = 0;
//4. Working With Loops, using a for loop to repeat breakfast / lunch / dinner input
//5. Control Structures and Logic, if/else used to give feedback based on goals

for (let i = 0; i < 3; i++) {
    if (i === 0) {
        console.log("Breakfast Macros");
    } else if (i === 1) {
        console.log("Lunch Macros");
    } else {
        console.log("Dinner Macros");
    }

    let protein = input.questionInt('Enter the protein (g): ');
    totalProtein += protein;
    let carbs = input.questionInt('Enter the carbs (g): ');
    totalCarbs += carbs;
    let fats = input.questionInt('Enter the fats (g): ');
    totalFats += fats;
    let calories = input.questionInt('Enter the calories: ');

    proteinIntake.push(protein);
    carbIntake.push(carbs);
    fatIntake.push(fats);
    calorieIntake.push(calories);
}
//6. Using Arrays, using array values with comparison logic with arrays

console.log("DAILY SUMMARY");

if (totalProtein >= proteinGoal) {
    console.log("Protein goal met \u{1F389}\u{1F4AA}");
} else {
    console.log("You need more protein.");
}

if (totalCarbs >= carbGoal) {
    console.log("Carb goal met \u{1F389}");
} else {
    console.log("You need more carbs.");
}

if (totalFats >= fatGoal) {
    console.log("Fat goal met \u{1F389}");
} else {
    console.log("You need more fats.");
}
if (totalCalories <= calorieGoal) {
    console.log("Calories are within your goal \u{1F389}");
} else {
    console.log("You are over your calorie goal.");
}
//final message using string method concatenation + 
let summaryMessage = "Great job tracking your macros \u{1F389}";
console.log(summaryMessage.trim().toLowerCase());