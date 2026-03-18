/* ________________________________________   
         ------ BRAINSTORMING ----
________________________________________*/

// input: user selections (uppercase, lowercase, numbers, symbols)
// output: generated password

// general idea:
// - when the user clicks "Generate Password", read all form inputs
// - get the password length from the input field
// - require at least one checkbox to be selected
// - loop through the checkbox NodeList to see what the user picked
// - push the selected character sets into one array
// - use a randomizer to build the password
// - use conditionals for validation and error handling

//------GLOBAL VARIABLES-----//
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const passwordStrengthButton = document.getElementById("passwordStrength");
const message = document.getElementById("passwordMessage");
const strengthMessage = document.getElementById("revealStrength");
//checkboxes in Node list. Using a combination of braket notation and dot notation i'm digging into the document object and accessing the first (and only) form on the page. Im then retrieving all all input elements within that form that have the name "options". The result is an array-like collection of those checkboxes that can be looped through to check which ones the user selected.
const checkBoxes = document.forms[0].elements.options;
//Debugging done here to ensure the checkboxes variable is returning the result I'm expected so I can set up the variable below.
// console.log(checkBoxes);
//this is an array of subarrays. Which ultimately links up to the node list [[upper],[lower], [nums], [symbols]]
const includesOptions = [
  [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
  ],
  [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ],
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  ["#", "$", "+", "*", "_", "-", "!", "@", "%", "?"],
];

//-----EVENT LISTENERS -----//

// Listen for a click on the generate button. Because this button is inside a form and uses submit behavior, preventDefault() stops the page from reloading.
// Once that default form behavior is stopped, generatePassword() is called and displays the new password on the page.
generateButton.addEventListener("click", (e) => {
  e.preventDefault();
  generatePassword();
});

// When the reset button is clicked, reload the page. This clears the generated password, strength message,and returns all form inputs to their default state.
resetButton.addEventListener("click", () => {
  document.getElementById("passwordGenerator").reset(); // reset method is resetting all form inputs
  message.value = "";
  strengthMessage.textContent = "";
});

// When the user clicks the "Check Password Strength" button,run the function that evaluates the current password value and displays the strength result to the user.
passwordStrengthButton.addEventListener("click", checkPasswordStrength);

function generatePassword() {
  let passwordInt = parseInt(document.getElementById("passwordLength").value);
  let newPassword = "";
  let passwordSpecifications = [];
  //debugging: parseInt() (as used above in the passwordInt var) converts the form input to a number, but if the input field is empty or contains invalid data it returns NaN (Not a Number).  Therefore, to account for that, the isNaN() method ensures we do not attempt to generate a password on a bad input.
  //Return early if the password length is missing or outside the allowed range
  if (passwordInt < 8 || passwordInt > 124 || isNaN(passwordInt)) {
    return (message.value = "Enter Valid Password Length");
  }

  //Iterate through the NodeList of checkbox inputs to determine which character sets the user selected. If a checkbox is checked (denoted in first conditionl), the corresponding character array from includesOptions is added to passwordSpecifications. The spread operator (...) expands the selected array so individual characters are added instead of creating nested arrays. Its going to be a flat array.
  for (let i = 0; i < checkBoxes.length; i++) {
    if (checkBoxes[i].checked === true) {
      passwordSpecifications.push(...includesOptions[i]);
    }
  }

  //if the length of  passwordSpecifications is 0, nothing was selected. Another early return here that displays an error message for the user to select 1 checkbox
  if (passwordSpecifications.length === 0) {
    return (message.value = "Required: Minimum 1 CheckBox");
  }
  // Buuilding a randomizer--builds the password one character at a time until the target length is reached.
  // passwordInt is the password length inputted by user. So as long as its greater than 0, I want this loop to run. I have all of the possible selections inputted into one array, I used the .length property to access the total number of selections for the randomizer. Each random character is added to the new password string and the last piece of code subtracts 1 from passwordInt. The loop will continue to run until the condition is met.
  //Typical use of methods used for a randomizer : Math.random() returns a floating number greater than or equal to 0 and less than 1. So that result is being multiplied by the length of the array of password specifications which holds all the possibilities based on checkboxes selected by user. Then Math.floor()method rounds down and returns the largest integer less than or equal to a given number.
  while (passwordInt > 0) {
    newPassword +=
      passwordSpecifications[
        Math.floor(Math.random() * passwordSpecifications.length)
      ];
    passwordInt--;
  }
  // the generated password is then displayed to the user.
  message.value = newPassword;
}

function checkPasswordStrength() {
  //this variable holds the value of the inputed password by the user
  let enteredPassword = document.getElementById("passwordMessage").value;
  // I used an array for cleaner code, so I could count how many tests were passed and use that to test the strenth of the password. Each regex checks for one strength requirement
  const strengthTest = [/[A-Z]/g, /[a-z]/g, /[0-9]/g, /[#$+*_\-!@%?]/g];
  // to start=> the count of tests is 0
  let countOfTests = 0;
  //if the entered password is an empty string, no input has been put in by the user. This will display a message for the user to input a password
  if (enteredPassword === "") {
    message.value = "Please Input Password Here";
    // break out of function so that the other code below is not executed
    return;
  }

  // Evaluate the password against each regular expression rule. filter() runs each regex test against the entered password usingRegExp.test(). Every successful match is kept in the resulting array.
  // The length of that array represents how many strength requirements (uppercase, lowercase, number, symbol) the password satisfies and stores it in this variable called countOfTests
  countOfTests = strengthTest.filter((regExTest) =>
    regExTest.test(enteredPassword),
  ).length;

  // Determine password strength based on character variety and length using a series of conditional statements.,
  if (countOfTests == 4 && enteredPassword.length >= 12) {
    strengthMessage.textContent = "This is a Strong Password";
  } else if (
    countOfTests == 3 &&
    enteredPassword.length >= 8 &&
    enteredPassword.length <= 11
  ) {
    strengthMessage.textContent = "This is a Medium Password";
  } else if (countOfTests < 3 || enteredPassword.length < 8) {
    strengthMessage.textContent = "This is a Weak Password";
  }
}
