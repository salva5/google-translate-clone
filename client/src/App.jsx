import { useStore } from './hooks/useStore.js'
import { Container, Row, Col, Button, Stack } from 'react-bootstrap'
import './App.css'
import { AUTO_LANGUAGE } from './constants.js'
import LanguageSelector from './components/LanguageSelector.jsx'
import TextArea from './components/TextArea.jsx'
import { useEffect } from 'react'
import { useDebounce } from './hooks/useDebounce.js'

function App () {
   const {
      fromLanguage,
      toLanguage,
      interchangeLanguages,
      setFromLanguage,
      setToLanguage,
      fromText,
      result,
      setFromText,
      setResult,
      loading
   } = useStore()

   const debouncedFromText = useDebounce(fromText, 300)

   useEffect(() => {
      if (debouncedFromText === '') return
      fetch('http://localhost:3000', {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json'
         },
         body: JSON.stringify({
            text: [fromText],
            target_lang: toLanguage
         })
      })
         .then((res) => {
            if (!res.ok) {
               throw new Error('Network response was not ok')
            }
            return res.json()
         })
         .then((data) => setResult(data))
         .catch(() => setResult('Error'))
   }, [debouncedFromText, toLanguage, fromLanguage])

   const handleClipboard = () => {
      navigator.clipboard.writeText(result)
   }
   const handleSpeak = () => {
      const utterance = new SpeechSynthesisUtterance(result)
      utterance.lang = 'en-US'
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
   }
   return (
      <Container fluid>
         <h2 className='mb-4'>GOOGLE TRANSLATE</h2>
         <Row>
            <Col>
               <Stack gap={2}>
                  <LanguageSelector
                     onChange={setFromLanguage}
                     value={fromLanguage}
                     type="from"
                  />
                  <TextArea
                     onChange={setFromText}
                     value={fromText}
                     type="from"
                  />
               </Stack>
            </Col>
            <Col xs="auto">
               <Button
                  variant="link"
                  disabled={fromLanguage === AUTO_LANGUAGE}
                  onClick={() => {
                     interchangeLanguages()
                  }}
               >
                  <i className="bi bi-arrow-left-right"></i>
               </Button>
            </Col>
            <Col>
               <Stack gap={2}>
                  <LanguageSelector
                     onChange={setToLanguage}
                     value={toLanguage}
                     type="to"
                  />
                  <div style={{ position: 'relative' }}>
                     <TextArea
                        onChange={setResult}
                        value={result}
                        type="to"
                        loading={loading}
                     />

                     <div
                        style={{
                           position: 'absolute',
                           left: 0,
                           bottom: 0,
                           display: 'flex'
                        }}
                     >
                        <Button variant="link" onClick={handleClipboard}>
                           <i className="bi bi-copy"></i>
                        </Button>
                        <Button variant="link" onClick={handleSpeak}>
                           <i className="bi bi-volume-up"></i>
                        </Button>
                     </div>
                  </div>
               </Stack>
            </Col>
         </Row>
      </Container>
   )
}

export default App
