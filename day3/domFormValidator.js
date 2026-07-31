class FormValidator {
  constructor(formElement) {
    this.form = formElement;
    this.usernameInput = formElement.querySelector('#username');
    this.emailInput = formElement.querySelector('#email');
    this.passwordInput = formElement.querySelector('#password');

    this.usernameError = formElement.querySelector('#username-error');
    this.emailError = formElement.querySelector('#email-error');
    this.passwordError = formElement.querySelector('#password-error');
  }

  validate() {
    let isValid = true;

    if (this.usernameInput.value.trim().length < 3) {
      this.usernameError.textContent = 'Username must be atleast 3 characters long';
      this.usernameError.style.display = 'block';
      isValid = false;
    } else {
      this.usernameError.textContent = '';
      this.usernameError.style.display = 'none';
    }

    if (!this.emailInput.value.includes('@')) {
      this.emailError.textContent = 'Invalid email address';
      this.emailError.style.display = 'block';
      isValid = false;
    } else {
      this.emailError.textContent = '';
      this.emailError.style.display = 'none';
    }

    if (this.passwordInput.value.length < 8) {
      this.passwordError.textContent = 'Password must be atleast 8 characters long';
      this.passwordError.style.display = 'block';
      isValid = false;
    } else {
      this.passwordError.textContent = '';
      this.passwordError.style.display = 'none';
    }

    return isValid;
  }
}
module.exports = FormValidator;
