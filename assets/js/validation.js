const Validation = {
  isRequired(value) {
    return value && value.toString().trim().length > 0;
  },

  isEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  isPhone(phone) {
    return /^[+]?[0-9\s\-\(\)]{10,15}$/.test(phone);
  },

  isNumber(num) {
    return !isNaN(num) && num >= 0;
  },

  showError(field, message) {
    const error = document.createElement("div");
    error.className = "error-message";
    error.textContent = message;
    error.style.cssText = `
      color: #ef4444;
      font-size: 11px;
      margin-top: 2px;
      font-weight: 500;
    `;
    field.parentNode.appendChild(error);
    field.classList.add("error");
    return error;
  },

  clearErrors(form) {
    form.querySelectorAll(".error-message").forEach((el) => el.remove());
    form.querySelectorAll(".error").forEach((el) => el.classList.remove("error"));
  },

  validateForm(form, rules) {
    Validation.clearErrors(form);
    let isValid = true;

    rules.forEach(({ field, validators, message }) => {
      const value = field.value;
      for (const validator of validators) {
        if (!validator(value)) {
          Validation.showError(field, message);
          isValid = false;
          break;
        }
      }
    });

    return isValid;
  },
};
