import nodemailer from 'nodemailer';

const emailOlvidePassword = async (datos) => {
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
    from: "veterinaria@apv.com",
    to: email,
    subject: "APV - Administrador de Pacientes de Veterinaria",
    text: "Restablece tu palabra clave",
    html: `<p>Hola ${nombre}, confirma tu cuenta en APV</p>
    <p>Sigue el siguiente enlace para generar una nueva contraseña</p>
    <a href="${process.env.FRONTEND_URL}/olvide-password/${token}">Restablecer contraseña</a>
    <p>Si tu no creaste esta cuenta, puedes ignorar este mensaje</p>
    `,
  });
  console.log(infoEmail);
  console.log("Mensaje enviado: %s", infoEmail.messageId);
};
export default emailOlvidePassword;