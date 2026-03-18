const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const passwordStrengthButton = document.getElementById("passwordStrength");
const message = document.getElementById("passwordMessage");
const strengthMessage = document.getElementById("revealStrength");

const checkBoxes = document.forms[0].elements.options;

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

generateButton.addEventListener("click", (e) => {
  e.preventDefault();
  generatePassword();
});

resetButton.addEventListener("click", () => {
  document.getElementById("passwordGenerator").reset();
  message.value = "";
  strengthMessage.textContent = "";
});

passwordStrengthButton.addEventListener("click", checkPasswordStrength);

function generatePassword() {
  let passwordInt = parseInt(document.getElementById("passwordLength").value);
  let newPassword = "";
  let passwordSpecifications = [];

  if (passwordInt < 8 || passwordInt > 124 || isNaN(passwordInt)) {
    return (message.value = "Enter Valid Password Length");
  }

  for (let i = 0; i < checkBoxes.length; i++) {
    if (checkBoxes[i].checked === true) {
      passwordSpecifications.push(...includesOptions[i]);
    }
  }

  if (passwordSpecifications.length === 0) {
    return (message.value = "Required: Minimum 1 CheckBox");
  }

  while (passwordInt > 0) {
    newPassword +=
      passwordSpecifications[
        Math.floor(Math.random() * passwordSpecifications.length)
      ];
    passwordInt--;
  }

  message.value = newPassword;
}

function checkPasswordStrength() {
  let enteredPassword = document.getElementById("passwordMessage").value;

  const strengthTest = [/[A-Z]/g, /[a-z]/g, /[0-9]/g, /[#$+*_\-!@%?]/g];

  let countOfTests = 0;

  if (enteredPassword === "") {
    message.value = "Please Input Password Here";

    return;
  }

  countOfTests = strengthTest.filter((regExTest) =>
    regExTest.test(enteredPassword),
  ).length;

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
