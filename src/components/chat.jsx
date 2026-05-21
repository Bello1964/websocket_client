import { useState, useEffect } from "react";
import InputMsg from "./inputMsg"
import socket from "../socket";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [userId] = useState(()=>crypto.randomUUID());

  //  Listen for incoming messages
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  //  Register user 
  useEffect(() => {
    socket.emit("register_user", userId);
  }, []);

  //  Send message 
  const sendMessage = (msg) => {
    if (!msg.trim() === "") return;

    socket.emit("send_private_message", {
      toUserId: userId,
      message: msg,
    });
  };

  return (
    <div style={{ padding: "20px", minWidth:"300px" }}>
      <h2>Live Chat</h2>

      <div
        style={{
          height: "300px",
          overflowY: "auto",
          background: "#130c0c",
          padding: "10px",
          borderRadius: "10px",
        }}
      >
        {messages.map((msg, index) => (
          <p key={index} style={{ color: "#E5E5E5" }}>
            <strong>{msg.from}:</strong> {msg.message}
          </p>
        ))}
      </div>

      <InputMsg   onSend={sendMessage}/>
      </div>)
}

export default Chat;