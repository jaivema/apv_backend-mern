# **Administrador de pacientes de veterinaria.**

### MongoDB / Express / React / Node.js

## Dependencias de desarrollo

[nodemon](https://www.npmjs.com/package/nodemon) para reiniciar el servidor de desarrollo en cada cambio.

## Dependencias de producción

[express](https://www.npmjs.com/package/express) | [cors](https://www.npmjs.com/package/cors)
[mongoose](https://www.npmjs.com/package/mongoose). Manejo de la base de datos a través de un esquema.
[bcrypt](https://www.npmjs.com/package/bcrypt). Encriptado de la contraseña directamente en la base de datos.
[JsonWebToken](https://www.npmjs.com/package/jsonwebtoken). Creo un token con la información del veterinario y lo guardo en la base de datos. Cuando la cuenta es confirmada se elimina y uso el token de un solo uso para confirmar la cuenta y cambiar la contraseña.
[dotenv](https://www.npmjs.com/package/dotenv). Variables de entorno.
[nodemailer](https://www.npmjs.com/package/nodemailer). Envio de emails.

## Documentación

Usando la app de [mailtrap](https://mailtrap.io/) como visor de emails ficticios enviados a través de [nodemailer](https://nodemailer.com/) para el envio de emails.
Postman para las pruebas API [Postman](https://www.getpostman.com/).
MongoDB Atlas para la base de datos [Atlas](https://www.mongodb.com/cloud/atlas).

## Comandos

```bash
npm run dev (for nodemon)
npm run start (for node)
```