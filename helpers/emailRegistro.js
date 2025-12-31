import nodemailer from 'nodemailer';

const emailRegistro = async (datos) => {
  var transport = nodemailer.createTransport(
  {
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    }
    });
  console.log(datos)
  const { email, nombre, token } = datos;
  const infoEmail = await transport.sendMail({
    from: "veterinarios@apv.com",
    to: email,
    subject: "APV - Administrador de Pacientes de Veterinaria",
    text: "Confirma tu cuenta en APV",
    html: `<p>Hola ${nombre}, confirma tu cuenta en APV</p>
    <p>Tu cuenta ya esta casi lista, solo debes confirmarla en el siguiente enlace:</p>
    <a href="${process.env.FRONTEND_URL}/confirmar/${token}">Confirmar Cuenta</a>
    <p>Si tu no creaste esta cuenta, puedes ignorar este mensaje</p>
    `,
  });
  console.log(infoEmail);
  console.log("Mensaje enviado: %s", infoEmail.messageId);
};
export default emailRegistro;