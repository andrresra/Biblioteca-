let nombres
let apellidos
let fechaNacimiento
let documentoIdentidad
let numCelular
let email
let contraseña
let confirmContraseña

nombres = prompt('ingresa aqui tu nombre')
apellidos = prompt('ingresa tus apellidos')
fechaNacimiento = prompt('ingresa tu fecha de nacimiento')
documentoIdentidad = prompt('ingresa tu numero de documento')
numCelular = prompt('ingresa tu numero de telefono')
email = prompt('registra tu correo electronico')
contraseña = prompt('asigna una contraseña')
confirmContraseña = prompt('confirma tu contraseña')

console.log('Nombres: ' + nombres, 'Apellidos: ' + apellidos, 'Fecha nacimiento: ' + fechaNacimiento, 'documento identidad: ' + documentoIdentidad, 'telefono: ' + numCelular, 'email: ' + email, 'contraseña: ' + contraseña, 'confirmacion de contraseña: ' + confirmContraseña)