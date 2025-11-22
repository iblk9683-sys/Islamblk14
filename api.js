const express = require('express');
const router = express.Router();

// بيانات السيرة الذاتية
const cvData = {
    personalInfo: {
        name: "محمد إسلام بلخير",
        location: "ولاية تيارت، الجزائر",
        phone: "0550523235",
        email: "iblk9683@gmail.com",
        title: "طالب حقوق قانون خاص | مبرمج | طباخ"
    },
    skills: {
        academic: [
            { name: "القانون الخاص", level: 90 },
            { name: "البحث القانوني", level: 85 }
        ],
        technical: [
            { name: "HTML & CSS", level: 85 },
            { name: "JavaScript", level: 80 },
            { name: "Node.js", level: 70 }
        ],
        other: [
            { name: "الطبخ", level: 85 },
            { name: "البيع الصيدلي", level: 80 },
            { name: "المقاولية", level: 75 }
        ]
    },
    certificates: [
        {
            title: "بائع صيدلي",
            description: "شهادة في مجال البيع الصيدلي تمكنت من خلالها من اكتساب مهارات البيع والتواصل مع العملاء في المجال الصحي."
        },
        {
            title: "شهادة المقاولية",
            description: "شهادة في مجال المقاولية والإدارة، ساعدتني على فهم أساسيات إدارة المشاريع والأعمال."
        },
        {
            title: "طالب حقوق قانون خاص",
            description: "أدرس حالياً في مجال القانون الخاص، وأعمل على تطوير معرفتي في مختلف فروع القانون."
        }
    ]
};

// API للحصول على بيانات السيرة الذاتية
router.get('/cv-data', (req, res) => {
    res.json({
        success: true,
        data: cvData
    });
});

// API للحصول على عدد الزوار (مثال مبسط)
let visitorCount = 0;
router.get('/visitors', (req, res) => {
    visitorCount++;
    res.json({
        success: true,
        count: visitorCount
    });
});

// API للتحقق من صحة البيانات
router.post('/validate-contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    const errors = [];

    if (!name || name.length < 2) {
        errors.push('الاسم يجب أن يكون أكثر من حرفين');
    }

    if (!email || !isValidEmail(email)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }

    if (!subject || subject.length < 5) {
        errors.push('الموضوع يجب أن يكون أكثر من 5 أحرف');
    }

    if (!message || message.length < 10) {
        errors.push('الرسالة يجب أن تكون أكثر من 10 أحرف');
    }

    if (errors.length > 0) {
        res.json({
            success: false,
            errors: errors
        });
    } else {
        res.json({
            success: true,
            message: 'البيانات صحيحة'
        });
    }
});

// دالة مساعدة للتحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

module.exports = router;