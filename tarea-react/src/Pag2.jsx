import Navegador from './componente/Navegador.jsx';
import RedesNavidad from './componente/RedesNavidad.jsx';
import GrillaNavidad from './componente/GrillaNavidad.jsx';
import './estilo.css';
export default function Pag2(){
    return(
        <div className='Completo'>
            <div className='titulo'>
            <center><h1>Simbolos Navideños</h1></center>
            </div> <Navegador></Navegador>
            <div className='cont'>
                        <div className='contenido1'>
                          <GrillaNavidad />
                        </div>
                        <div className='contenido2'>
                            <RedesNavidad />
                        </div>
                        </div>
        </div>
    )
}