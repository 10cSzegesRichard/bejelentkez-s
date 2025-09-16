const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');

loginBtn.onclick = () => {
  loginForm.classList.add('active');
  registerForm.classList.remove('active');
};

registerBtn.onclick = () => {
  registerForm.classList.add('active');
  loginForm.classList.remove('active');
};

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

loginForm.onsubmit = function(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const error = document.getElementById('loginError');

  if (!validateEmail(email)) {
    error.textContent = 'Hibás email formátum!';
  } else if (password.length < 4) {
    error.textContent = 'A jelszónak legalább 4 karakteresnek kell lennie!';
  } else {
    error.textContent = '';
    alert('Sikeres bejelentkezés!');
  }
};

registerForm.onsubmit = function(e) {
  e.preventDefault();
  const email = document.getElementById('registerEmail').value;
  const pw1 = document.getElementById('registerPassword1').value;
  const pw2 = document.getElementById('registerPassword2').value;
  const error = document.getElementById('registerError');

  if (!validateEmail(email)) {
    error.textContent = 'Hibás email formátum!';
  } else if (pw1 !== pw2) {
    error.textContent = 'A jelszavak nem egyeznek!';
  } else if (pw1.length < 4) {
    error.textContent = 'A jelszónak legalább 4 karakteresnek kell lennie!';
  } else {
    error.textContent = '';
    alert('Sikeres regisztráció!');
  }
};
