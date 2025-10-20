
import style from "./Header.module.css";
import { IoClose } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const [Active, setActive] = useState(false);

  return (
    <div className={style.parrent}>
      <div className={style.continer}>
        <div className={style.logo}>
          <img src="pic/vector.png" alt="none" />
          <p className={style.logotext}>flora</p>
        </div>
        <div className={style.dropdown}>
          <button
            style={{ zIndex: "1000" }}
            className={style.btnnav}
            onClick={() => setActive((prev) => !prev)}
          >
            {Active ? <IoClose /> : <GiHamburgerMenu />}
          </button>
          <nav className={`${style.continernav} ${Active ? style.show : ""}`}>
            <NavLink className={style.link} to="/">Home</NavLink>
            <NavLink className={style.link} to="/About">About</NavLink>
            <NavLink className={style.link} to="/Service">Service</NavLink>
            <NavLink className={style.link} to="/NewProperty">New Property</NavLink>
            <NavLink className={style.link} to="/Contact">Contact</NavLink>
            <div className={`${style.loginMobile} ${Active ? style.show : ""}`}>
              <NavLink className={style.logbutton} to="/login">Login</NavLink>
            </div>
          </nav>
          <div className={style.loginDesktop}>
            <NavLink className={style.logbutton} to="/login">Login</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
