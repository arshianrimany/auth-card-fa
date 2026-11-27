const card = document.getElementById('authCard');
const loginBox = card.querySelector('.form-box.login');
const registerBox = card.querySelector('.form-box.register');
const loginInfo = card.querySelector('.info-content.login');
const registerInfo = card.querySelector('.info-content.register');

function setAuthMode(isRegister) {
  card.classList.toggle('active', isRegister);
  loginBox.inert = isRegister;
  registerBox.inert = !isRegister;
  loginInfo.setAttribute('aria-hidden', String(isRegister));
  registerInfo.setAttribute('aria-hidden', String(!isRegister));
}

document.getElementById('toRegister').addEventListener('click', () => setAuthMode(true));
document.getElementById('toLogin').addEventListener('click', () => setAuthMode(false));


document.querySelectorAll('.toggle-pass').forEach((btn) => {
  btn.addEventListener('click', () => {
    const input = btn.parentElement.querySelector('input');
    const isHidden = input.type === 'password';

    input.type = isHidden ? 'text' : 'password';
    btn.classList.toggle('active', isHidden);
    btn.setAttribute(
      'aria-label',
      isHidden ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'
    );
  });
});

function getErrorMessage(input) {
  const v = input.validity;

  if (v.valueMissing) {
    return 'این فیلد نباید خالی باشد.';
  }

  if (v.typeMismatch) {
    return 'ایمیل را درست وارد کن، مثل name@gmail.com';
  }

  if (v.tooShort) {
    return `حداقل ${input.minLength} کاراکتر وارد کن.`;
  }

  return '';
}
function showError(input) {
  const message = getErrorMessage(input);
  const errorBox = input.parentElement.querySelector('.error-msg');

  errorBox.textContent = message;
  input.parentElement.classList.toggle('has-error', message !== '');

  return message === '';
}
function validateForm(form) {
  let allValid = true;

  form.querySelectorAll('input').forEach((input) => {
    if (!showError(input)) {
      allValid = false;
    }
  });

  return allValid;
}
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateForm(e.target)) return;
  e.target.reset();
});

document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateForm(e.target)) return;
  e.target.reset();
  setAuthMode(false);
  showSuccess('حساب با موفقیت ساخته شد . حالا وارد شو✅')
});
document.querySelectorAll('.input-box input').forEach((input) => {
  input.addEventListener('input', () => {
    if (input.parentElement.classList.contains('has-error')) {
      showError(input);
    }
  });
});

const successMsg = document.querySelector('.success-msg');
function showSuccess(text) {
  successMsg.textContent = text;
  successMsg.classList.add('show');

  setTimeout(() => {
    successMsg.classList.remove('show');
  }, 4000);
}