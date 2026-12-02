const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.all('*', (req, res) => {
  console.log('==============================');
  console.log('المسار المطلوب:', req.method, req.originalUrl);
  console.log('البيانات المرسلة (Body):', JSON.stringify(req.body));
  console.log('المعاملات (Query):', JSON.stringify(req.query));
  console.log('==============================');

  res.json({
    code: 0,
    ret: 0,
    status: "success",
    message: "ok",
    data: {}
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
