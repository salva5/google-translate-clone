const getTranslation = require('../services/translateService')

const translateController = (req, res) => {
   const textToTranslate = req.body
   getTranslation(textToTranslate).then((text) => res.json(text))
      .catch(err => console.log(err.message))
}

module.exports = translateController
