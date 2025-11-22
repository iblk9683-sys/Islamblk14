const nodemailer = require('nodemailer');

// إعداد إرسال البريد الإلكتروني
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// التحقق من اتصال البريد
transporter.verify((error, success) => {
    if (error) {
        console.log('❌ خطأ في إعداد البريد الإلكتروني:', error);
    } else {
        console.log('✅ إعداد البريد الإلكتروني جاهز');
    }
});

module.exports = transporter;