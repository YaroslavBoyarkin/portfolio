document.addEventListener('invalid', (event) => {
  const field = event.target;
  if (field.validity.valueMissing) {
    field.setCustomValidity('Заповни це поле.');
  } else if (field.type === 'email' && field.validity.typeMismatch) {
    field.setCustomValidity('Введи повну електронну адресу зі знаком @.');
  }
}, true);

document.addEventListener('input', (event) => {
  if (event.target.matches('input, textarea')) {
    event.target.setCustomValidity('');
  }
});
