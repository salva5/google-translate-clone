import { Form } from 'react-bootstrap'

const TextArea = ({ onChange, value, type, loading }) => {
   const styles = type === 'to' ? { backgroundColor: '#dbd7d7', border: '0' } : {}
   const placeholder = type === 'from'
      ? 'Introducir texto'
      : loading
         ? 'Traduciendo...'
         : 'Traducción'
   return (
      <Form.Control
         style={styles}
         rows={4}
         as="textarea"
         autoFocus= {type === 'from'}
         disabled={type === 'to'}
         placeholder={placeholder}
         value={value}
         onChange={(e) => onChange(e.target.value)}
      />
   )
}

export default TextArea
