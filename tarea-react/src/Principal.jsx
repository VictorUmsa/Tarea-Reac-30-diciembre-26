import Card from './componente/Card.jsx';
import RedesNavidad from './componente/RedesNavidad.jsx';
import Navegador from './componente/Navegador.jsx';
import './estilo.css';
export default function Principal(){
    return(
        <div className='Completo'>
            
            <div className='titulo'>
                <center><h1>Navidad</h1></center>
            </div>
            <Navegador></Navegador>
            <div className='cont'>
            <div className='contenido1'>
                <Card></Card>
            </div>
            <div className='contenido2'>
                <RedesNavidad />
            </div>
            </div>
        </div>
        
    );
}