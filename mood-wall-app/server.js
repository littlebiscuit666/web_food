const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// 创建数据库连接
const db = new sqlite3.Database('./recipes.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

// 初始化数据库
function initializeDatabase() {
  db.serialize(() => {
    // 创建心情墙表
    db.run(`CREATE TABLE IF NOT EXISTS mood_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mood TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  });
}


// API 接口：发布心情
app.post('/api/post', (req, res) => {
  const { mood, message } = req.body;

  if (!mood || !message) {
    return res.status(400).json({ error: 'Mood and message are required' });
  }

  if (message.length > 100) {
    return res.status(400).json({ error: 'Message must be less than 100 characters' });
  }

  const stmt = db.prepare('INSERT INTO mood_posts (mood, message) VALUES (?, ?)');
  stmt.run(mood, message, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(201).json({ id: this.lastID });
  });
  stmt.finalize();
});

// API 接口：获取最近20条心情记录
app.get('/api/posts', (req, res) => {
  db.all('SELECT * FROM mood_posts ORDER BY timestamp DESC LIMIT 20', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// API 接口：删除心情记录
app.delete('/api/posts/:id', (req, res) => {
  const id = req.params.id;

  db.run('DELETE FROM mood_posts WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (this.changes === 0) {
      res.status(404).json({ error: 'Post not found' });
      return;
    }

    res.status(200).json({ message: 'Post deleted successfully' });
  });
});

// 默认路由返回前端页面
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// 优雅关闭数据库连接
process.on('exit', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
  });
});
