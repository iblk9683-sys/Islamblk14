const express = require('express');
const router = express.Router();
const transporter = require('../config/email');

// معالجة نموذج التواصل
router.post('/send', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // التحقق من البيانات
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'جميع الحقول مطلوبة'
            });
        }

        // إعداد محتوى البريد
        const mailOptions = {
            from: email,
            to: process.env.EMAIL_USER,
            subject: `رسالة جديدة من موقع السيرة الذاتية: ${subject}`,
            html: `
                <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #2c3e50;">رسالة جديدة من موقع السيرة الذاتية</h2>
                    <div style="background: #f8f9fa; padding: 20px; border-radius: 8px;">
                        <p><strong>الاسم:</strong> ${name}</p>
                        <p><strong>البريد الإلكتروني:</strong> ${email}</p>
                        <p><strong>الموضوع:</strong> ${subject}</p>
                        <p><strong>الرسالة:</strong></p>
                        <div style="background: white; padding: 15px; border-radius: 5px; margin-top: 10px;">
                            ${message.replace(/\n/g, '<br>')}
                        </div>
                    </div>
                    <p style="color: #666; margin-top: 20px;">
                        تم إرسال هذه الرسالة من خلال نموذج التواصل في موقع السيرة الذاتية
                    </p>
                </div>
            `
        };

        // إرسال البريد
        await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: 'تم إرسال رسالتك بنجاح، وسيتم الرد عليك قريباً.'
        });

    } catch (error) {
        console.error('❌ خطأ في إرسال البريد:', error);
        res.status(500).json({
            success: false,
            message: 'حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.'
        });
    }
});

module.exports = router;