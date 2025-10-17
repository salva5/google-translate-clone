import { useReducer } from 'react'
import { AUTO_LANGUAGE } from '../constants'

const initialState = {
   fromLanguage: 'auto',
   toLanguage: 'EN',
   fromText: '',
   result: '',
   loading: false
}
const reducer = (state = initialState, { type, payload }) => {
   switch (type) {
   case 'INTERCAMBIAR_IDIOMAS':{
      if (state.fromLanguage === AUTO_LANGUAGE) return state
      const loading = state.fromText !== ''
      return {
         ...state,
         fromLanguage: state.toLanguage,
         toLanguage: state.fromLanguage,
         fromText: state.result,
         loading,
         result: ''
      }
   }
   case 'SET_FROM_LANGUAGE': {
      if (state.fromLanguage === payload) return state
      const loading = state.fromText !== ''
      return {
         ...state,
         fromLanguage: payload,
         result: '',
         loading
      }
   }

   case 'SET_TO_LANGUAGE': {
      if (state.toLanguage === payload) return state
      const loading = state.fromText !== ''
      return {
         ...state,
         toLanguage: payload,
         result: '',
         loading
      }
   }

   case 'SET_FROM_TEXT':{
      const loading = payload !== ''
      return {
         ...state,
         loading,
         fromText: payload,
         result: ''
      }
   }
   case 'SET_RESULT':
      return {
         ...state,
         loading: false,
         result: payload
      }
   default:
      return state
   }
}

export const useStore = () => {
   const [{
      fromLanguage,
      toLanguage,
      fromText,
      result,
      loading
   }, dispatch] = useReducer(reducer, initialState)

   const interchangeLanguages = () => dispatch({ type: 'INTERCAMBIAR_IDIOMAS' })
   const setFromLanguage = (payload) => dispatch({ type: 'SET_FROM_LANGUAGE', payload })
   const setToLanguage = (payload) => dispatch({ type: 'SET_TO_LANGUAGE', payload })
   const setFromText = (payload) => dispatch({ type: 'SET_FROM_TEXT', payload })
   const setResult = (payload) => dispatch({ type: 'SET_RESULT', payload })

   return {
      fromLanguage,
      toLanguage,
      fromText,
      result,
      loading,
      interchangeLanguages,
      setFromLanguage,
      setToLanguage,
      setFromText,
      setResult
   }
}
