// Experiment 6: checks the connect form in the browser before it is sent.

const form = document.querySelector('.connect-form');
const success = document.getElementById('form-success');

// Turn off the browser's own pop-up messages so this script can show its own.
form.noValidate = true;

// Writes a message under a field and marks the field as invalid.
function showError(field, message) {
  const error = document.getElementById(field.id + '-error');
  error.textContent = message;
  field.setAttribute('aria-invalid', 'true');
}

// Removes the message under a field.
function clearError(field) {
  const error = document.getElementById(field.id + '-error');
  error.textContent = '';
  field.removeAttribute('aria-invalid');
}

// Each check gets the field's value and returns an error message,
// or an empty string when the value is fine.
function checkName(value) {
  if (value === '') {
    return 'Please enter your full name.';
  }
  return '';
}

function checkEmail(value) {
  if (value === '') {
    return 'Please enter your email address.';
  }

  // Some text, an @, a domain name, a dot and an ending such as com or in.
  // [^\s@]+ means "one or more characters that are not a space or @".
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(value)) {
    return 'Enter an email address like name@example.com.';
  }
  return '';
}

function checkPhone(value) {
  if (value === '') {
    return 'Please enter your phone number.';
  }

  // Allow spaces, hyphens and the +91 country code, then count what is left.
  const digits = value.replace(/[\s-]/g, '').replace(/^\+91/, '');
  if (!/^[0-9]{10}$/.test(digits)) {
    return 'Enter a 10-digit phone number, for example 98765 43210.';
  }
  return '';
}

function checkPurpose(value) {
  if (value === '') {
    return 'Please choose a reason for getting in touch.';
  }
  return '';
}

// Which check to run for each field, by its id.
const checks = {
  'full-name': checkName,
  email: checkEmail,
  phone: checkPhone,
  purpose: checkPurpose
};

// Checks one field and shows or clears its message.
// Returns true when the field is valid.
function validate(field) {
  const message = checks[field.id](field.value.trim());

  if (message !== '') {
    showError(field, message);
    return false;
  }

  clearError(field);
  return true;
}

form.addEventListener('submit', function (event) {
  // Stay on this page instead of sending the form.
  event.preventDefault();

  success.textContent = '';
  let firstInvalid = null;

  for (const id in checks) {
    const field = document.getElementById(id);
    if (!validate(field) && firstInvalid === null) {
      firstInvalid = field;
    }
  }

  // Move the cursor to the first field that needs fixing.
  if (firstInvalid !== null) {
    firstInvalid.focus();
    return;
  }

  // Every check passed: thank the visitor by name and empty the form.
  // The name is saved first because reset() empties the field.
  const name = document.getElementById('full-name').value.trim();
  form.reset();
  success.textContent = 'Thank you, ' + name + '. Your details are valid. ' +
    'This site has no server, so nothing was sent.';
});

// Check each field as soon as the visitor leaves it ("blur"),
// and check again while they type to fix a field marked invalid.
for (const id in checks) {
  const field = document.getElementById(id);

  field.addEventListener('blur', function () {
    if (field.value.trim() !== '') {
      validate(field);
    }
  });

  field.addEventListener('input', function () {
    if (field.getAttribute('aria-invalid') === 'true') {
      validate(field);
    }
  });
}

// The Reset button also removes every message.
form.addEventListener('reset', function () {
  success.textContent = '';
  for (const id in checks) {
    clearError(document.getElementById(id));
  }
});
