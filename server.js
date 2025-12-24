const express = require("express");
const cors = require("core");

const app = express();
app.use(core());

app.get("/message", (req, res) => {
    res.send("Hello from Backend ");
});

app.listen(5000, () => {
    console.log("Server running on http:localhost:5000");  
});
