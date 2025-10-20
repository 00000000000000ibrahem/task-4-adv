import Footer from '../Footer';
import Home1 from '../Home/Home1';
import Home2 from '../Home/Home2';
import Home3 from '../Home/Home3';
import Home4 from '../Home/Home4';
import style from './Home.module.css';

const Home = () => {
    return (
        <div className={style.parrent}>
            <div className={style.continer}>
                <div className={style.divimg}>
                <p className={style.para1imge}>Discover a place you will love to live</p>
                <p className={style.para2imge}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.</p>
                <div className={style.divobject}>
                    <div className={style.allpart}>
                        <div className={style.part1}>
                            <div className={style.styleimg}>
                                <img src='pic/group 1316.png' alt='none' style={{zIndex:"100000"}}/>
                            </div>
                            
                            <div className={style.stylepart}>
                                <p className={style.para1part}>Location</p>
                                <p className={style.para2part}>Ahmedabad, India</p>
                            </div>
                        </div>
                        {/*  */}
                        <div className={style.part1}>
                            <div className={style.styleimg}>
                                <img className={style.picture} src='pic/dollar-circle.png' alt='none'/>
                            </div>
                            
                            <div className={style.stylepart}>
                                <p className={style.para1part}>Price</p>
                                <p className={style.para2part}>$1000 - $10,000</p>
                            </div>
                        </div>
                        {/*  */}
                        <div className={style.part1}>
                            <div className={style.styleimg}>
                                <img className={style.picture} src='pic/house.png' alt='none'/>
                            </div>
                            
                            <div className={style.stylepart}>
                                <p className={style.para1part}>Type of Property</p>
                                <p className={style.para2part}>Apartment</p>
                            </div>
                        </div>
                        {/*  */}
                    </div>
                </div>
            </div>
            </div>
            <Home1/>
            <Home2/>
            <Home3/>
            <Home4/>
            <Footer/>
        </div>
    );
}

export default Home;
