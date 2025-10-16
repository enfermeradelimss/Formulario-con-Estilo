document.getElementById("formularioRegistro").addEventListener("submit", function (e) {
  const password = document.querySelector('input[name="password"]').value;
  const confirmPassword = document.querySelector('input[name="confirmPassword"]').value;

  if (password !== confirmPassword) {
    alert("Las contraseñas no coinciden.");
    e.preventDefault();
  }

  const terminos = document.querySelector('input[name="terminos"]');
  if (!terminos.checked) {
    alert("Debes aceptar los términos y condiciones.");
    e.preventDefault();
  }
});