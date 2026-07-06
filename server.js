const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// 👉 ЦЕЙ РЯДОК ВАЖЛИВИЙ! Він підключає папку public
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/main.html');
});

app.listen(PORT, () => {
  console.log(`🌐 Сервер запущено на http://localhost:${PORT}`);
});