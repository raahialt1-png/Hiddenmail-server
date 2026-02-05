const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const emailUser = process.env.GMAIL_USER;
const emailPass = process.env.GMAIL_PASS;

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: emailUser,
        pass: emailPass
    }
});

app.post('/send-email', async (req, res) => {
    const { from, fromName, to, subject, body } = req.body;
    try {
        console.log(`Sending email...`);
        await transporter.sendMail({
            from: `"${fromName}" <${emailUser}>`, 
            replyTo: from, 
            to: to,
            subject: subject,
            text: body,
        });
        res.status(200).send({ success: true });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: error.toString() });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
