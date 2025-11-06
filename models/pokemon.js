const { schema } = require('mongoose');

const pokemonSchema = new schema({
  id:{
    type: Number,
    required: true,
  },
  nome : {
    type: String,
    required: true,
  },
  altura: {
    type: Number,
    required: true,
    min: 0
  },
  peso: {
    type: Number,
    required: true,
    min: 0
  },
  imagem:{
    type: String,
    required: true,
    validate:{
      validator: (valor)=>{
        return valor.startsWith('http://') || valor.startsWith('https://');
      },
      message: () => 'A imagem deve ser uma URL válida começando com http:// ou https://'
    }
  },
  ataques: {
    type: [String],
    required: true,
  },
  estatisticas: {
    type: String,
    required: true,
  }
});

module.exports = pokemonSchema;