const $ = id => document.getElementById(id)

const validar = (input, cond, msg) => {
  const box = input.parentElement
  const error = box.querySelector('small')

  box.classList.toggle('ok', cond)
  box.classList.toggle('error', !cond)
  error.textContent = cond ? '' : msg
}

$('name').oninput = e =>
  validar(e.target, e.target.value.length > 2, 'Mínimo 3 letras')

$('email').oninput = e =>
  validar(e.target, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value), 'Correo inválido')

$('phone').oninput = e =>
  validar(e.target, /^09\d{8}$/.test(e.target.value), 'Debe empezar con 09')

$('pass').oninput = e =>
  validar(e.target, e.target.value.length >= 6, 'Mínimo 6 caracteres')

$('form').onsubmit = e => {
  e.preventDefault()
  $('msg').textContent = 'Registro correcto ✔'
}