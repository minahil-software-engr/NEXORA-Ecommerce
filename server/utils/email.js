import nodemailer from 'nodemailer'

let transporter = null

const initializeTransporter = () => {
  if (!transporter) {
    const smtpHost = process.env.EMAIL_HOST || 'smtp.gmail.com'
    const smtpPort = Number(process.env.EMAIL_PORT) || 587
    const smtpSecure = process.env.EMAIL_SECURE === 'true'
    const smtpUser = process.env.EMAIL_USER || ''
    const smtpPass = process.env.EMAIL_PASSWORD || ''

    transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })
  }
  return transporter
}

const sendEmail = async ({ email, subject, message }) => {
  try {
    const transport = initializeTransporter()

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'nexora@yourdomain.com',
      to: email,
      subject,
      html: message,
    }

    await transport.sendMail(mailOptions)
  } catch (error) {
    console.error('Email sending error:', error)
    throw error
  }
}

export default sendEmail