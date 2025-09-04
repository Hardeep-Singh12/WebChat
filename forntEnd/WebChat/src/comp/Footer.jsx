import React from 'react'
import style from "./Footer.module.css"
function Footer() {
  return (
    <>
      <footer className={style.footerContanir}>
        <div className={style.oneSesion}>
          <ul style={{listStyle:"none"}}>
            <li><h1>Let Talk</h1></li>
            <li>Eamil : harseespsinghsardar@gmail.com</li>
            <li>Address : Haryana,India</li>
          </ul>
        </div>

        <div>
         <h1>WebChat</h1>
         <p>since@2025,being happy</p>

        </div>
        
      </footer>
    </>
  )
}

export default Footer