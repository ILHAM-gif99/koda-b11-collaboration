const verifyUserInput = {
  menuOption: (input, min, max) => {
    const trimmed = String(input).trim();
    if (trimmed === "") return false;
    const num = Number(trimmed);
    if (Number.isNaN(num) || !Number.isInteger(num) || num < min || num > max) {
      return false;
    }
    return num;
  },

  menuItem: (input, menuLimit) => {
    const trimmed = String(input).trim();
    if (trimmed === "") return false;
    const inputCode = Number(trimmed);
    if (
      Number.isNaN(inputCode) ||
      !Number.isInteger(inputCode) ||
      inputCode <= 0 ||
      inputCode > menuLimit
    ) {
      return false;
    }
    return inputCode - 1;
  },

  quantity: (input) => {
    const trimmed = String(input).trim();
    if (trimmed === "") return false;
    const inputCode = Number(trimmed);
    if (
      Number.isNaN(inputCode) ||
      !Number.isInteger(inputCode) ||
      inputCode <= 0
    ) {
      return false;
    }
    return inputCode;
  },

  yesNo: (input) => {
    const trimmed = String(input).trim().toLowerCase();
    return trimmed === "y" || trimmed === "n";
  },

  nonEmptyText: (input) => {
    return String(input).trim().length > 0;
  },

  payment: (input, grandTotal) => {
    const trimmed = String(input).trim();
    if (trimmed === "") return false;
    const amount = Number(trimmed);
    if (Number.isNaN(amount) || amount < grandTotal) {
      return false;
    }
    return amount;
  },
};

export default verifyUserInput;
