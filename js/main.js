function validateData() {
  var user = document.getElementById("user").value.trim();
  var email = document.getElementById("email").value.trim();
  var password = document.getElementById("password").value.trim();
  var confirm = document.getElementById("confirm").value.trim();
  var result = document.getElementById("result");
  var submitForm = document.getElementById("submitForm");

  result.setAttribute("class", "alert alert-danger");
  submitForm.setAttribute("class", "btn btn-danger btn-block");

  if (user === "" || email === "" || password === "" || confirm === "") {
    result.innerHTML = "Please fill in all fields.";
    return false;
  } else if (user.length < 5 || user.length > 15) {
    result.innerHTML = "Username must be between 5 and 15 characters.";
    return false;
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1 || email.length < 5) {
    result.innerHTML = "Enter a valid email address.";
    return false;
  } else if (password.length < 8) {
    result.innerHTML = "Password must be at least 8 characters long.";
    return false;
  } else if (password !== confirm) {
    result.innerHTML = "Passwords do not match.";
    return false;
  }


  window.location.href = "success.html";
  return false;
}
