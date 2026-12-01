import Navegador from './componente/Navegador.jsx';
import RedesNavidad from './componente/RedesNavidad.jsx';
import EstadosNavidad from './componente/EstadosNavidad.jsx';

import './estilo.css';
export default function Pag3(){
    return(
        <div className='Completo'>
            <div className='titulo'>
            <center><h1>Papa Noel</h1></center>
            </div> <Navegador></Navegador>
            <div className='cont'>
                        <div className='contenido1'>
                        <EstadosNavidad />
                        </div>
                        <div className='contenido2'>
                            <RedesNavidad />
                        </div>
                        </div>
        </div>
    )
}