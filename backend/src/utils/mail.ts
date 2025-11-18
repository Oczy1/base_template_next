import { createTransport } from 'nodemailer'

const smtpTransporter = createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_USER,     // например: noreply@yourdomain.ru
        pass: process.env.SMTP_PASS, // SMTP-пароль (или обычный, если нет отдельного)
    },
    tls: {
        rejectUnauthorized: false,
    }
})


export async function sendConfirmationEmail(to: string, code: number): Promise<void> {
    const mailOptions = {
        from: `"<Название> Team" <${process.env.SMTP_USER}>`,
        to,
        subject: 'Ваш код подтверждения',
        text: `Ваш код подтверждения: ${code}. Он действителен 15 минут.`,
        html: `
            <p>Здравствуйте, ${to}</p>
            <p>Ваш код подтверждения: <strong>${code}</strong></p>
            <p>Код будет действителен в течение <strong>15 минут</strong>.</p>
            <p>Если вы не запрашивали этот код, проигнорируйте это письмо.</p>
            <br/>
            <p>С уважением,<br/>Команда поддержки <Название></p>
        `
    };
    // Пробуем отправить письмо, бросаем ошибку дальше, если что-то пойдёт не так
    await smtpTransporter.sendMail(mailOptions)
}