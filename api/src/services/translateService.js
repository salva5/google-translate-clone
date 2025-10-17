const axios = require('axios')

const getTranslation = async (textToTranslate) => {
   const url = 'https://api-free.deepl.com/v2/translate'
   const apiKey = process.env.API_KEY

   const { data } = await axios.post(url, textToTranslate,
      {
         headers: {
            Authorization: `DeepL-Auth-Key ${apiKey}`,
            'User-Agent': 'YourApp/1.2.3',
            'Content-Type': 'application/json'
         }
      }
   )
   return data.translations[0].text
}
module.exports = getTranslation
