import { Link } from "react-router-dom";
import style from "./Navbar.module.css"
import { useEffect, useState } from "react";

function Navbar() {
  const [token, setToken] = useState(sessionStorage.getItem("token"));

    useEffect(() => {
    const storedToken = sessionStorage.getItem("token");
    setToken(storedToken);
  }, []);



  return (<>    <nav className={style.navbar}>
      <div className={style.logo} > E-WebChat </div>
      <div className={style.link}>
        <Link to="/" className={style.navLink} >Home</Link>
       <Link className={style.navLink} to="/login" >Login</Link>
      </div>
    </nav>
    
    </>

  );
}

export default Navbar;