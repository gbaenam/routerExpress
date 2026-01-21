
const express = require('express');
const router = express.Router(); // Creamos el mostrador específico

router.get('/pizza', (req, res) => res.send("Aquí tienes tu Pizza 🍕"));
router.get('/pasta', (req, res) => res.send("Aquí tienes tu Pasta 🍝"));

module.exports = router; // Lo dejamos listo para que el recepcionista lo use