import style from "./footer.module.css"
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { GrLinkedinOption } from "react-icons/gr";
const Footer = () => {
    return (
        <div className={style.father}>
        <div className={style.parrent} >
            <div className={style.continer1}>
                <img src="pic/vector.png" alt="none" />
                <p className={style.flora}>flora</p>
                <p className={style.para1}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.</p>
            </div>
            <div className={style.continer2}>
                <h2 className={style.h2}>Service</h2>
                <div>
                    <p className={style.para2}>Payment & Tax</p>
                    <p className={style.para2}>Features</p>
                    <p className={style.para2}>View Booking</p>
                    <p className={style.para2}>Support</p>
                </div>
            </div>
            <div  className={style.continer3}>
                <h2 className={style.h2}>About</h2>
                <div>
                    <p className={style.para2}>About us</p>
                    <p className={style.para2}>News</p>
                    <p className={style.para2}>Pricing</p>
                    <p className={style.para2}>New Property</p>
                </div>
            </div>
            <div  className={style.continer4}>
                <h2 className={style.Location}>Our Location</h2>
                <p  className={style.para3}>2972 Westheimer Rd. Santa Ana, Illinois 85486 </p>
                <div className={style.continer5}>
                    <div className={style.social}><FaFacebookF style={{color:"white"}} /></div>
                    <div className={style.social}><FaTwitter style={{color:"white"}}/></div>
                    <div className={style.social}><GrLinkedinOption style={{color:"white"}}/></div>
                </div>
            </div>
        </div>
        <div className={style.line}></div>
        <div className={style.parrent2}>
            <div >
            <p>Copyright 2024 flora. All Rights Reserved</p>
        </div>
        <div className={style.parrent3}>
            <p className={style.para22}>Terms & Conditions</p>
            <p className={style.para22}>Privacy Policy</p>
        </div>
        </div>
        </div>
    );
}

export default Footer;
