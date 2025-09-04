import { useEffect } from "react";
import { useState } from "react";
import { io, Socket } from "socket.io-client";
import { jwtDecode } from "jwt-decode";
import style from './ChatHome.module.css'
import { useNavigate } from "react-router-dom";


const socket = io("http://localhost:3000");
function ChatHome() {
  // sessionStorage.removeItem("AllMessage")

  let navigate = useNavigate()

  const [message, setMessage] = useState("");

  const [AllMessage, setAllMessage] = useState([]);
  const [user, setUser] = useState("");


  const handleLogout = () => {
    sessionStorage.removeItem("AllMessage");
    sessionStorage.removeItem("name");
    navigate("/")
  };
  useEffect(() => {
    let token = sessionStorage.getItem("token")
    if (token) {
      const decoded = jwtDecode(token)
      console.log(decoded);
      setUser(decoded)

    }
  }, [])


  console.log(user);

  useEffect(() => {
    const savedMessages = JSON.parse(sessionStorage.getItem("AllMessage")) || [];
    setAllMessage(savedMessages);

  }, []);
  useEffect(() => {
    const handleMessage = (data) => {
      setAllMessage((prev) => {
        const updated = [...prev, data];
        sessionStorage.setItem("AllMessage", JSON.stringify(updated));
        return updated;
      });
    };

    socket.on("resiveMassage", handleMessage);

    return () => {
      socket.off("resiveMassage", handleMessage); 
    };
  }, []);

  function sendData() {
    if (message.trim()) {
      socket.emit("sendMessage", { username: UserName, message: message })
      setMessage("")
    }
  }
  console.log(AllMessage);
  let UserName = sessionStorage.getItem("name")


  return (
    <div className={style.main} >
      <div className={style.sideBar}>
        <span >
          <h4>Open World Room</h4> <hr />
          <h4>your private room <hr /> </h4>
        </span>
        <span >
          <h2>name: {user.name}</h2>
          <h4>phone_no: {user.contact_info}</h4>
          <h4>gender: {user.gender}</h4>
          <h4>bio: {user.bio}</h4>
          <button className={style.btn} onClick={handleLogout}>SignOut</button>
        </span>

      </div>
      <div className={style.chatRoom}>
        <div className={style.messArea} >
          {AllMessage.map((msg, i) => (
            <p className={style.mss} key={i}>{msg.username}:
              <b> {msg.message}</b>
            </p>
          ))}
        </div>
        <span className={style.messInput}>
          <input type="text" placeholder="type message" onChange={(e) => { setMessage(e.target.value) }} value={message} />
          <button onClick={sendData}>send</button></span>
      </div>
    </div>
  )
}

export default ChatHome