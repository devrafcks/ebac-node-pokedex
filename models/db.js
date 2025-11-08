const mongoose = require('mongoose');
const pokemonSchema = require('./pokemon');
const dotenv = require('dotenv');
dotenv.config();

const DB_URI = process.env.DB_URI

const Pokemon = mongoose.model('Pokemon', pokemonSchema);

const connect = new mongoose.connect(DB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => { 
  console.log('Conexão com o banco de dados estabelecida com sucesso!');
}).catch((error) => {
  console.error('Erro ao conectar ao banco de dados:', error);
});

module.exports = {
  Pokemon,
  connect,
};