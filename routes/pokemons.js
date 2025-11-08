const express = require('express');
const { Pokemon } = require('../models/db');
const router = express.Router();

router.get('/pokemons', (req, res) => {
  Pokemon.find().then((pokemons) => {
    res.render('views/pokemons/index', { pokemons });
  }).catch((error) => {
    res.status(500).json({ error: 'Erro ao buscar pokémons' });
  });
});

module.exports = router;