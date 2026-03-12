const express = require('express');
const path = require('path');
const app = new express();

// 1. Cấu hình thư mục chứa các tệp tĩnh
app.use(express.static('public'));

// 2. Route cho trang chủ (Home)
app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'pages/index.html'));
});

// --- THÊM 3 ROUTE MỚI Ở ĐÂY ---

// Route cho trang About
app.get('/about.html', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'pages/about.html'));
});

// Route cho trang Contact
app.get('/contact.html', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'pages/contact.html'));
});

// Route cho trang Sample Post
app.get('/post.html', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'pages/post.html'));
});

// ------------------------------

// 3. Khởi động server
app.listen(4000, () => {
    console.log('--- SERVER ĐANG CHẠY ---');
    console.log('Hãy mở trình duyệt và truy cập: http://localhost:4000');
});