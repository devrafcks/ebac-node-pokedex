const express = require('express');
const pokemonsRouter = require('./routes/pokemons');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const { connect } = require('./models/db');

app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use('/', pokemonsRouter);

app.listen(PORT, () => {
  connect();
  console.log(`Servidor rodando na porta ${PORT}`);
});