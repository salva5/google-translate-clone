import { Form } from 'react-bootstrap'
import { AUTO_LANGUAGE, SUPORTED_LANGUAGES } from '../constants'

// eslint-disable-next-line react/prop-types
const LanguageSelector = ({ onChange, value, type }) => {
   return (
      <Form.Select
         aria-label="Select language"
         onChange={(e) => onChange(e.target.value)}
         value={value}
      >
         {
            type === 'from' && <option value={AUTO_LANGUAGE} >Detectar idioma</option>
         }
         {
            Object.entries(SUPORTED_LANGUAGES).map(([key, literal]) => <option key={key} value={key}>{literal}</option>)
         }

      </Form.Select>
   )
}

export default LanguageSelector
