import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'   
// import Cat from './cat.jsx'
import Login from './login.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Cat/> */}
  <Login/>
  <Source
      student="dhiya"
      age="18"
      dept="cse"
      year="2nd"
      father="hariharaboopathy"
      college="Covai"
      place="pollachi"
      email="dhiya001@gmail.com"
      mobile="9944061178"
    />
  </StrictMode>
)
