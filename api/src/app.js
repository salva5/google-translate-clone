const translateController = require('./controllers/translateController')
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(express.json())
app.use(cors())

app.post('/', translateController)

module.exports = app
