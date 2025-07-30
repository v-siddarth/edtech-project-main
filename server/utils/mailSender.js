const nodemailer = require("nodemailer")

const MAIL_HOST=process.env.MAIL_HOST || 'smtp.gmail.com'
const MAIL_USER=process.env.MAIL_USER || '20sdeveloper4209@gmail.com'
const MAIL_PASS=process.env.MAIL_PASS || 'dshewmutjfzfdlvx'

const mailSender = async (email, title, body) => {
  try { 
    let transporter = nodemailer.createTransport({
      host: MAIL_HOST,
      auth: {
        user: MAIL_USER,
        pass: MAIL_PASS,
      },
      secure: false,
    })

    let info = await transporter.sendMail({
      from: `"Studynotion | CodeHelp" <${MAIL_USER}>`, // sender address
      to: `${email}`, // list of receivers
      subject: `${title}`, // Subject line
      html: `${body}`, // html body
    })
    console.log(info.response)
    return info
  } catch (error) {
    console.log(error.message)
    return error.message
  }
}

module.exports = mailSender
