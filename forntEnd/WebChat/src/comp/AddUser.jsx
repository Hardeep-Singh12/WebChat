import React from 'react'
import { useState } from 'react';
import axios from "axios";
import Style from './AddUser.module.css'
import { Link } from 'react-router-dom';

function AddUser() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bio: "",
    gender: "",
    contact_info: "",
    password: "",
    role: ""
  });
  const [data, setdata] = useState(null)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      let req = await axios.post("http://localhost:3000/user/addUser", formData, {
        headers: { "Content-Type": "application/json" }
      })
      console.log("backend", req.data)
      setdata(req.data)

    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className={Style.container}>
      <h1 style={{ padding: "22px" }}>Rigister In Form</h1>

      <form action="sumbit" onSubmit={handleSubmit} className={Style.formContainer}>
        <table className={Style.tbl}>
          <tbody>
          <tr>
            <td> <label htmlFor="name">Name </label></td>
            <td> <input type="text" name='name' placeholder='enter name' className={Style.entry} id='name' value={formData.name} onChange={handleChange} /><br /> </td>
          </tr>
          <tr>
            <td><label htmlFor="email">Email</label></td>
            <td><input type="email" name="email" id="email" placeholder='enter email' className={Style.entry} value={formData.email} onChange={handleChange} /><br /> </td>
          </tr>

          <tr>
            <td><label htmlFor="gender">Gender</label></td>
            <td><input type="text" name='gender' id='gender' placeholder='your gender' className={Style.entry} value={formData.gender} onChange={handleChange} /><br /></td>
          </tr>
          <tr>
            <td><label htmlFor="contact_info">Contact_Info</label> </td>
            <td><input type="text" name='contact_info' placeholder='please provide Cntact Info' id='contact_info' className={Style.entry} value={formData.contact_info} onChange={handleChange} /><br /></td>
          </tr>
          <tr>
            <td><label htmlFor="role">role</label></td>
            <td><input type="text" name='role' id='role' className={Style.entry} placeholder='it can be user or admin' value={formData.role} onChange={handleChange} /><br /></td>
          </tr>

          <tr>
            <td><label htmlFor="password">Password</label></td>
            <td><input type="password" name='password' id='password' placeholder='enter password' className={Style.entry} value={formData.password} onChange={handleChange} /><br /></td>
          </tr>
          <tr>
            <td><label htmlFor="bio">Bio</label></td>
            <td><textarea type="text" name='bio' id='bio' placeholder='enter about you' className={Style.entry} value={formData.bio} onChange={handleChange} /><br /></td>
          </tr>
          </tbody>
        </table>
       <span>
           <button type='submit' className={Style.btn}>submit</button>
          <button className={Style.btn}> <Link className={Style.navLink} to="/login" >logIN</Link></button></span>
      </form>


      {/* {data ? (
        <div style={{ marginTop: "20px" }}>
          <h3> {data.data.message}</h3>
          <p><b>ID:</b> {data.data._id}</p>
          <p><b>Username:</b> {data.data.name}</p>
          <p><b>Email:</b> {data.data.email}</p>
          <p><b>Role:</b> {data.data.role}</p>
          <p><b>bio:</b> {data.data.bio}</p>
          <p><b>gender:</b> {data.data.gender}</p>
          <p><b>contact_info:</b> {data.data.contact_info}</p>
        </div>
      ) : (<h1>no value</h1>)} */}
    </div>
  )
}

export default AddUser