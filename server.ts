import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Serve static files from the root directory
// This includes index.html, index.js, index.css, and all asset directories
app.use(express.static(process.cwd()));

// Puja Midde's Contact Information
const CONTACT_EMAIL = 'middepuja1005@gmail.com';

// API routes
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log(`[Puja Portfolio] New message from ${name} (${email}): ${message}`);
  
  // Respond with success
  res.status(200).json({ 
    status: 'success', 
    message: `Thank you ${name}, Puja Midde will get back to you soon at ${CONTACT_EMAIL}!` 
  });
});

// Fallback to index.html for SPA-like behavior if needed (though this is mostly static)
app.get('*', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
