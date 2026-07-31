const FormValidator = require('./domFormValidator');

describe('FormValidator', () => {
  let form;
  let validator;

  beforeEach(() => {
    document.body.innerHTML = `
      <form id="test-form">
        <div>
          <input type="text" id="username" value="" />
          <span id="username-error" style="display: none;"></span>
        </div>
        <div>
          <input type="text" id="email" value="" />
          <span id="email-error" style="display: none;"></span>
        </div>
        <div>
          <input type="password" id="password" value="" />
          <span id="password-error" style="display: none;"></span>
        </div>
      </form>
`;
    form = document.getElementById('test-form');
    validator = new FormValidator(form);
  });

  test('should display errors when all fields are invalid', () => {
    document.getElementById('username').value = 'Ab';
    document.getElementById('email').value = 'invalidemail.com';
    document.getElementById('password').value = '123';
    const result = validator.validate();
    expect(result).toBeFalsy();

    expect(document.getElementById('username-error').textContent).toBe(
      'Username must be atleast 3 characters long'
    );
    expect(document.getElementById('email-error').textContent).toBe('Invalid email address');
    expect(document.getElementById('password-error').textContent).toBe(
      'Password must be atleast 8 characters long'
    );
    expect(document.getElementById('username-error').style.display).toBe('block');
    expect(document.getElementById('email-error').style.display).toBe('block');
    expect(document.getElementById('password-error').style.display).toBe('block');
  });

  test('should clear all errors and return true when all fields are valid', () => {
    document.getElementById('username').value = 'Neha';
    document.getElementById('email').value = 'nehaa@gmail.com';
    document.getElementById('password').value = '11111111';
    const result = validator.validate();
    expect(result).toBeTruthy();

    expect(document.getElementById('username-error').textContent).toBe('');
    expect(document.getElementById('email-error').textContent).toBe('');
    expect(document.getElementById('password-error').textContent).toBe('');
    expect(document.getElementById('username-error').style.display).toBe('none');
    expect(document.getElementById('email-error').style.display).toBe('none');
    expect(document.getElementById('password-error').style.display).toBe('none');
  });
});
