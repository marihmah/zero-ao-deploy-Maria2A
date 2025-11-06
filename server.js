require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors()); // permite requisições de qualquer origem (inclui file://)
app.use(express.json());

// Conexão com MongoDB Atlas
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('Erro: defina MONGODB_URI no arquivo .env');
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => console.log('Conectado ao MongoDB Atlas'))
  .catch((err) => {
    console.error('Falha ao conectar ao MongoDB:', err.message);
    process.exit(1);
  });

// Schema e Model
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

// Rota de saúde
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Rota de cadastro
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ ok: false, message: 'Campos obrigatórios faltando.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ ok: false, message: 'Email inválido.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ ok: false, message: 'A senha deve ter pelo menos 6 caracteres.' });
    }

    // Verifica duplicidade
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ ok: false, message: 'Email já cadastrado.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, passwordHash });

    return res.status(201).json({ ok: true, message: 'Cadastro realizado com sucesso!', userId: user._id });
  } catch (err) {
    console.error('Erro no cadastro:', err);
    return res.status(500).json({ ok: false, message: 'Erro interno no servidor.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
