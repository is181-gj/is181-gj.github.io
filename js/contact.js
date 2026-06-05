// validate contact form fields and show inline error messages

(function () {
  // Get form elements
  var form = document.querySelector('form');
  var nameInput = form.querySelector('input[type="text"]');
  var emailInput = form.querySelector('input[type="email"]');
  var messageInput = form.querySelector('textarea');
  var genderRadios = form.querySelectorAll('input[name="gender"]');
  var interestCheckboxes = form.querySelectorAll('input[type="checkbox"][name="programming"]');
  var submitBtn = form.querySelector('input[type="button"][value="Submit"]');
  var resetBtn = form.querySelector('input[type="reset"]');

  // One-line comment: Very simple email check (contains '@' and a '.' after it)
  function email_validation(email) {
    if (!email) return false;
    var v = email.trim();
    return v.indexOf('@') > 0 && v.indexOf('.') > v.indexOf('@') + 1 && v.indexOf(' ') === -1;
  }

  // One-line comment: Create or return an existing error element for a target node
  function errortest(target) {
    var next = target.parentNode.querySelector('.error-message');
    if (!next) {
      next = document.createElement('div');
      next.className = 'error-message';
      next.style.color = 'red';
      next.style.fontSize = '0.9rem';
      next.style.marginTop = '4px';
      target.parentNode.appendChild(next);
    }
    return next;
  }

  // One-line comment: Remove the error element associated with the given target
  function clear(target) {
    var err = target.parentNode.querySelector('.error-message');
    if (err) err.textContent = '';
    target.style.outline = '';
  }

  // One-line comment: Show an error message beneath the given input/label
  function showerror(target, message) {
    var err = errortest(target);
    err.textContent = message;
    target.style.outline = '2px solid rgba(255,0,0,0.25)';
  }

  // One-line comment: Show a green success message below the form (temporary)
  function verified(message) {
    var existing = form.querySelector('.form-success');
    if (!existing) {
      existing = document.createElement('div');
      existing.className = 'form-success';
      existing.style.color = 'green';
      existing.style.marginTop = '8px';
      form.appendChild(existing);
    }
    existing.textContent = message;
    setTimeout(function () {
      existing.textContent = '';
    }, 4000);
  }

  // One-line comment: Validate the entire form and return true if valid
  function formvalidation() {
    var valid = true;

    // Name required
    if (!nameInput.value.trim()) {
      showerror(nameInput, 'Name is required.');
      valid = false;
    } else {
      clear(nameInput);
    }

    // Email required + regex
    var emailVal = emailInput.value.trim();
    if (!emailVal) {
      showerror(emailInput, 'Email is required.');
      valid = false;
    } else if (!email_validation(emailVal)) {
      showerror(emailInput, 'Please enter a valid email address.');
      valid = false;
    } else {
      clear(emailInput);
    }

    // Message required, min 10 characters
    var msg = messageInput.value.trim();
    if (!msg) {
      showerror(messageInput, 'Message is required.');
      valid = false;
    } else if (msg.length < 10) {
      showerror(messageInput, 'Message must be at least 10 characters.');
      valid = false;
    } else {
      clear(messageInput);
    }

    // Gender required (one radio selected)
    var genderSelected = Array.prototype.slice.call(genderRadios).some(function (r) { return r.checked; });
    if (!genderSelected) {
      // show error beneath the last radio's parent element
      var lastRadio = genderRadios[genderRadios.length - 1];
      showerror(lastRadio, 'Please select your gender.');
      valid = false;
    } else {
      var lastRadio = genderRadios[genderRadios.length - 1];
      clear(lastRadio);
    }

    // At least one interest checkbox required
    var interestSelected = Array.prototype.slice.call(interestCheckboxes).some(function (c) { return c.checked; });
    if (!interestSelected) {
      var lastChk = interestCheckboxes[interestCheckboxes.length - 1];
      showerror(lastChk, 'Please select at least one interest.');
      valid = false;
    } else {
      var lastChk = interestCheckboxes[interestCheckboxes.length - 1];
      clear(lastChk);
    }

    return valid;
  }

  // One-line comment: Clear all inline error messages in the form
  function clearall() {
    var errs = form.querySelectorAll('.error-message');
    errs.forEach(function (e) { e.textContent = ''; });
    [nameInput, emailInput, messageInput].forEach(function (el) { el.style.outline = ''; });
    var success = form.querySelector('.form-success');
    if (success) success.textContent = '';
  }

  // One-line comment: Handle the submit button click, validate and simulate submission
  function submit() {
    if (formvalidation()) {
      verified('Form validated successfully (simulation).');
      // Simulate sending: here you could use fetch() to send to server if available
      form.reset();
      setTimeout(clearall, 500);
    }
  }

  // One-line comment: Initialize event listeners for submit and reset
  function init() {
    if (!form) return;
    submitBtn.addEventListener('click', function (e) { submit(); });
    resetBtn.addEventListener('click', function () { clearall(); });

    // Live validation clearing on input
    [nameInput, emailInput, messageInput].forEach(function (el) {
      el.addEventListener('input', function () { clear(el); });
    });
    genderRadios.forEach(function (r) { r.addEventListener('change', function () { clear(genderRadios[genderRadios.length - 1]); }); });
    interestCheckboxes.forEach(function (c) { c.addEventListener('change', function () { clear(interestCheckboxes[interestCheckboxes.length - 1]); }); });
  }

  // Run initializer (script expected to be loaded with `defer`)
  init();
})();
