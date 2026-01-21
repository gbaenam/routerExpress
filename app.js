
const express = require('express')
const app = express()

app.get("/", (req, res) => {
    res.send('Bienvenidos a mi restaurante!')
})

const routerComida = require('./comida') // Traemos el mostrador

// El recepcionista dice: "Si la ruta empieza por /restaurante, ve con ellos"
app.use('/restaurante', routerComida)

app.listen(3000, () => {
    console.log('El servidor está corriendo en el puerto 3000')
})