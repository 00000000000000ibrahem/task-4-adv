import style from './homefilter.module.css';
import { NavLink } from 'react-router-dom';

const Homefilter = () => {
    return (
        <nav className={style.parrent}>
            <NavLink className={({ isActive }) => (isActive ? style.activelink : style.navFilter)} to="Residential">Residential Property</NavLink>
            <NavLink className={({ isActive }) => (isActive ? style.activelink : style.navFilter)} to="Commercial">Commercial Property</NavLink>
            <NavLink className={({ isActive }) => (isActive ? style.activelink : style.navFilter)} to="Agriculture">Agriculture Property</NavLink>
            <NavLink className={({ isActive }) => (isActive ? style.activelink : style.navFilter)} to="Industrial">Industrial Property</NavLink>
        </nav>
    );
}

export default Homefilter;
