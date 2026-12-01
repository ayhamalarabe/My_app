const express = require('express');
const app = express();
app.use(express.json());

// تسجيل جميع الطلبات التي يرسلها التطبيق لمعرفة المسارات المطلوبة
app.all('*', (req, res) => {
  console.log('طلب جديد من التطبيق:', req.method, req.originalUrl);
  res.json({
    code: 200,
    status: "success",
    message: "تم الاتصال بسيرفرك الخاص بنجاح",
    data: {}
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
