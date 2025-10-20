import { Outlet } from 'react-router-dom';
import Info from '../components/info/Info';
import Homefilter from './Homefilter';

const Home4 = () => {
    return (
        <div>
            <Info header="Best Real Estate Deals" para='Lorem ipsum dolor sit amet, consectetur adipiscing eli'/>
            <Homefilter/>
            <Outlet/>
        </div>
    );
}

export default Home4;
