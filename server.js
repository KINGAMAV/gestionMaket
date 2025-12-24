// Entry point for the API
const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Servir les fichiers frontend
app.use(express.static('frontend'));

console.log("✅ Utilisation de la base de données temporaire");

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/stock', require('./routes/stock.routes'));
app.use('/api/stores', require('./routes/store.routes'));

app.get('/', (req, res) => res.send({status: 'ok', message: 'Stock API'}));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));