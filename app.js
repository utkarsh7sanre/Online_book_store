const express = require('express');
const path = require('path');
const app = express();
const userRoutes = require('./routes/user'); 
const bookRoutes = require("./routes/book");
const favbook = require("./routes/favourite")



require('./connection/connection');           

app.use(express.static(path.join(__dirname,"public")))
app.use(express.json());


// app.use('/', userRoutes);  

app.use('/books',bookRoutes);
// app.use("/favbook",favbook);
app.use("/favbook", favbook);

// app.get("/login",(req,res)=>{
//   //  res.sendFile(path.join(__dirname, "public", "Home.html"));
// })

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "Home.html"));
});





// Start the server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
