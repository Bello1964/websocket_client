import { useEffect, useState } from "react";


export default function InputMsg({ onSend }) {
  const [message, setMessage] = useState("");
  const handleSend = ()=> { 
     if (!message.trim()) return
         onSend(message);
         setMessage("");
        };

  return ( 
    <div style={{
        marginBottom: "1rem",
        display: "flex"
                 }}>
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        style={{
          flex:      "1",
          marginTop: "10px",
          padding:   "10px",
          background:"#0D0D0D",
          color:     "#d0d0d0",
          border:    "1px solid #333",
        
    }}
        onKeyDown={(e) => {
          e.key === "Enter" && handleSend();
        }}
      />
      
      <button
        onClick={handleSend}
        style={{
          padding: "10px 16px",
          marginTop: "10px",
          background: "#b0aeae",
          color: "#1514146c",
          border: "none",
          cursor: "pointer",
        }}
      >
        Send
      </button>
    </div>
  );     
}


