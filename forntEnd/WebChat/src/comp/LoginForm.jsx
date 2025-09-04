import axios from 'axios';
import style from "./LoginFrom.module.css"
import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";



const LoginForm = () => {

  
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [Message, setMessage] = useState(null)
  const [Token, setToken] = useState(null)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      let req = await axios.post("http://localhost:3000/user/login", formData, {
        headers: { "Content-Type": "application/json" }
      })
      console.log("backend", req.data)
      // setdata(req.data)
      setMessage("You are LogIn Successful")

      setToken(req.data.token)
      let username = req.data.name
      sessionStorage.setItem("name", username)

      navigate("/chat")


    } catch (error) {
      console.log(error);
      setMessage("Email or Password is wrong")
    }
  }
  sessionStorage.setItem("token", Token)



  return (
    <>

      <div className={style.container} >
        <h1 style={{ padding: "22px" }}>Log In Form</h1>
        <form action="submit" onSubmit={handleSubmit} className={style.formContainer} >
          <table className={style.tbl}>
            <tbody>
              <tr>
                <td><label htmlFor="email">email</label></td>
                <td><input type="email" name="email" className={style.entry} id="email" value={formData.email} onChange={handleChange} /><br /></td>
              </tr>

              <tr>
                <td><label htmlFor="password">password</label></td>
                <td><input type="password" name='password' className={style.entry} id='password' value={formData.password} onChange={handleChange} /><br /></td>
              </tr>
            </tbody>
          </table>
          {Token ? (
            <button className={style.btn}> <Link className={style.navLink} to="/chat" >logIN</Link></button>
          ) : (
            <button className={style.btn}>logIN</button>
          )}

        </form>
        {Message && <h3>{Message}</h3>}
      </div>
    </>

  )
}

export default LoginForm