import Navegador from './componente/Navegador.jsx';
import RedesNavidad from './componente/RedesNavidad.jsx';
import DeseosNavidad from './componente/DeseosNavidad.jsx';
import './estilo.css';
export default function Pag4(){
    return(
        <div className='Completo'>
            <div className='titulo'>
            <center><h1>Significado</h1></center>
            </div> <Navegador></Navegador>
            <div className='cont'>
                        <div className='contenido1'>
                           <DeseosNavidad />
                        </div>
                        <div className='contenido2'>
                            <RedesNavidad />
                        </div>
                        </div>
        </div>
    )
}