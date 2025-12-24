import {  useState } from "react";
import Box from "./components/box";
import File from "./components/file";

function App() {
  const [message, setMessage] =useState("");

  const getMessasge = async () => {
    const response = awalt fetch("");
    const data = awalt responce.text();
    setMessage(data);
  };
  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>MERN connection</h1>
      <button onClick={getMessasge}>Get Message</button>
      <p>{message}</p>
      <Box/>
      <File/>
    </div>
  );
}