const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// POST /api/auth/register - تسجيل حساب جديد
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // التحقق من البيانات
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'جميع الحقول مطلوبة'
      });
    }

    // التحقق من أن المستخدم غير موجود
    const existingUser = await User.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'المستخدم موجود بالفعل'
      });
    }

    // تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash(password, 10);

    // إنشاء المستخدم
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      enrolled_subjects: []
    });

    res.status(201).json({
      success: true,
      data: {
        userId: user._id,
        username: user.username,
        email: user.email,
        enrolled_subjects: user.enrolled_subjects
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'خطأ في التسجيل',
      message: error.message
    });
  }
});

// POST /api/auth/login - تسجيل الدخول
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'البريد وكلمة المرور مطلوبة'
      });
    }

    // البحث عن المستخدم
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'بيانات الدخول غير صحيحة'
      });
    }

    // التحقق من كلمة المرور
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'بيانات الدخول غير صحيحة'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        userId: user._id,
        username: user.username,
        email: user.email,
        enrolled_subjects: user.enrolled_subjects
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'خطأ في تسجيل الدخول',
      message: error.message
    });
  }
});

// GET /api/auth/user/:userId - الحصول على معلومات المستخدم
router.get('/user/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'المستخدم غير موجود'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'خطأ في جلب البيانات'
    });
  }
});

// PUT /api/auth/user/:userId/subjects - تحديث المواد المختارة
router.put('/user/:userId/subjects', async (req, res) => {
  try {
    const { enrolled_subjects } = req.body;
    
    const user = await User.findById(req.params.userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'المستخدم غير موجود'
      });
    }

    user.enrolled_subjects = enrolled_subjects;
    await user.save();

    res.status(200).json({
      success: true,
      data: {
        enrolled_subjects: user.enrolled_subjects
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'خطأ في التحديث'
    });
  }
});

module.exports = router;