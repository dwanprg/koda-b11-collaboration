const verifyUserInput = {
  menuOption: (input, min, max) => {
    const trimmed = String(input).trim();
    if (trimmed === "") {
      return false;
    }
    const num = Number(trimmed);
    if (Number.isNaN(num) || !Number.isInteger(num) || num < min || num > max) {
      return false;
    }
    return num;
  },
  menuItem: (input, menuLimit) => {
    const inputCode = input;
    if (inputCode === "") {
      return false;
    } else if (Number(inputCode) <= 0 || Number(inputCode) > menuLimit) {
      return false;
    } else {
      return inputCode;
    }
  },
  quantiy: (input) => {
    const inputCode = Number(input);
    if (input === "") {
      return false;
    } else if (typeof inputCode !== "number") {
      return false;
    } else if (inputCode <= 0) {
      return false;
    } else {
      return true;
    }
  },

  out: (input) => {
    if (input.trim().toLowerCase() === "keluar") {
      return false;
    } else {
      return true;
    }
  },
};

export default verifyUserInput;
