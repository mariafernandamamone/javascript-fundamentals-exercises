const lengthInput = document.getElementById('lengthInput');
const generateBtn = document.getElementById('generateBtn');
const passwordOutput = document.getElementById('passwordOutput');

const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';

function showResult(message, isError = false) {
  passwordOutput.textContent = message;
  passwordOutput.classList.toggle('password-gen__output--error', isError);
}

function generatePassword() {
  const rawValue = lengthInput.value.trim();
  const length = Number(rawValue);

  if (rawValue === '' || length < 4) {
    showResult('Password length must be at least 4 characters.', true);
    return;
  }

  let password = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  showResult(password);
}

generateBtn.addEventListener('click', generatePassword);

lengthInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    generatePassword();
  }
});