const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const uploadDir = path.join(__dirname, 'storage', 'product');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '';
    const filename = `product_${Date.now()}${ext}`;
    cb(null, filename);
  }
});

const upload = multer({ storage });
const app = express();
app.use(cors());

// serve uploaded files
app.use('/storage', express.static(path.join(__dirname, 'storage')));

app.post('/product/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded', successs: false });
  }

  res.json({
    file_name: req.file.filename,
    message: 'ok',
    successs: true,
    filePath: `/storage/product/${req.file.filename}`
  });
});

const port = 3000;
app.listen(port, () => console.log(`Upload test server listening on :${port}`));
