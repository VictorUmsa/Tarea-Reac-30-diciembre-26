import Navegador from './componente/Navegador.jsx';
import CarruselNavidad from "./componente/CarruselNavidad.jsx";
import RedesNavidad from './componente/RedesNavidad.jsx';
import './estilo.css';
export default function Pag1 (){
    return(
        <div className='Completo'> 
            <div className='titulo'>
            <center><h1>Que es?</h1></center>
            </div> <Navegador></Navegador>
            <div className='cont'>
                        <div className='contenido1'>
                            <CarruselNavidad/>
                        </div>
                        <div className='contenido2'>
                            <RedesNavidad />
                        </div>
                        </div>
        </div>
    )
}