import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Principal from './Principal.jsx'
import Navegador from './componente/Navegador.jsx'
import Pag1 from './Pag1.jsx'
import Pag2 from './Pag2.jsx'
import Pag3 from './Pag3.jsx'
import Pag4 from './Pag4.jsx'
import './estilo.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    
      <Routes>
        <Route path='/' element={<Principal/>}></Route>
        <Route path='/Prin' element={<Principal/>}></Route>
        <Route path='/Pag1' element={<Pag1/>}></Route>
        <Route path='/Pag2' element={<Pag2/>}></Route>
        <Route path='/Pag3' element={<Pag3/>}></Route>
        <Route path='/Pag4' element={<Pag4/>}></Route>
      </Routes>
     
      <footer><center>Diseñado por: Mamani Asquicho Victor Hugo</center></footer>
    </BrowserRouter>
  </StrictMode>
)