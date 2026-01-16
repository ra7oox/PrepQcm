const API_URL = 'http://localhost:5000/api';

// ============ AUTH API ============
export const AuthAPI = {
  // تسجيل حساب جديد
  async register(username, email, password) {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // تسجيل الدخول
  async login(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // الحصول على معلومات المستخدم
  async getUserInfo(userId) {
    const response = await fetch(`${API_URL}/auth/user/${userId}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // تحديث المواد المختارة
  async updateEnrolledSubjects(userId, enrolledSubjects) {
    const response = await fetch(`${API_URL}/auth/user/${userId}/subjects`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enrolled_subjects: enrolledSubjects })
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  }
};

// ============ QUIZ API ============
export const QuizAPI = {
  // الحصول على جميع المواد
  async getAllSubjects() {
    const response = await fetch(`${API_URL}/subjects`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // الحصول على تفاصيل مادة
  async getSubjectDetails(subjectId) {
    const response = await fetch(`${API_URL}/subjects/${subjectId}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // بدء الاختبار
  async startQuiz(subjectId, levelNum) {
    const response = await fetch(`${API_URL}/quiz/${subjectId}/${levelNum}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // إرسال الإجابات
  async submitQuiz(subjectId, levelNum, answers) {
    const userId = Storage.getCurrentUser()?.userId;
    const response = await fetch(`${API_URL}/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        subjectId, 
        levelNum, 
        answers,
        userId 
      })
    });
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  }
};

// ============ PROGRESS API ============
export const ProgressAPI = {
  // الحصول على تقدم المستخدم في مادة معينة
  async getUserProgress(userId, subjectId) {
    const response = await fetch(`${API_URL}/progress/${userId}/${subjectId}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  },

  // الحصول على كل تقدم المستخدم
  async getAllUserProgress(userId) {
    const response = await fetch(`${API_URL}/progress/${userId}`);
    const data = await response.json();
    if (!data.success) throw new Error(data.error);
    return data.data;
  }
};

// ============ LOCAL STORAGE ============
export const Storage = {
  // حفظ بيانات المستخدم الحالي
  setCurrentUser(userData) {
    try {
      console.log('Saving user to localStorage:', userData);
      const dataToSave = JSON.stringify(userData);
      localStorage.setItem('currentUser', dataToSave);
      
      // التحقق من الحفظ
      const saved = localStorage.getItem('currentUser');
      console.log('Verification - Data saved:', saved);
      
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  // الحصول على المستخدم الحالي
  getCurrentUser() {
    try {
      const data = localStorage.getItem('currentUser');
      console.log('Getting user from localStorage:', data);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  },

  // تسجيل الخروج
  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('quizResult');
    console.log('User logged out, localStorage cleared');
  },

  // حفظ نتيجة الاختبار
  saveQuizResult(result) {
    localStorage.setItem('quizResult', JSON.stringify(result));
  },

  // الحصول على نتيجة الاختبار
  getQuizResult() {
    const data = localStorage.getItem('quizResult');
    return data ? JSON.parse(data) : null;
  },

  // التحقق من تسجيل الدخول
  isLoggedIn() {
    const user = this.getCurrentUser();
    return user !== null && user.userId !== undefined;
  }
};