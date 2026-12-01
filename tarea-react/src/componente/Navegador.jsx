import '../estilo.css';
import {Link} from 'react-router-dom';
export default function Navegador(){
    return(
        <nav className='menu'><center>
            <button type="button" ><Link to='/Prin' className="btn btn-warning text-decoration-none">NAVIDAD</Link></button>
            <button type="button" ><Link to='/Pag1' className="btn btn-danger text-decoration-none">Que es?</Link></button>
            <button type="button" ><Link to='/Pag2' className="btn btn-secondary text-decoration-none">Simbolos Navideños</Link></button>
            <button type="button" ><Link to='/Pag3'className="btn btn-success text-decoration-none">Papa Noel</Link></button>
            <button type="button" ><Link to='/Pag4' className="btn btn-warning text-decoration-none">Significado</Link></button></center>
        </nav>
    )
}