require("dotenv").config(); 
// const dns = require("dns")
// dns.setServers(["1.1.1.1", "8.8.8.8"]);
const express = require("express");

const app = express(); //initialize express
const path= require('path')
const userRouter = require("./routes/route");

app.use(express.json()) //to enable app to send json data/ to be used after app creation

// app.use(express.json())
app.use(express.static(path.join(__dirname,'dist')))

const cors = require("cors")
app.use(cors({
    origin:process.env.CLIENT_URL || "http://localhost:5173",
    methods:["GET","POST","PUT","PATCH","DELETE"],
    allowedHeaders:["Content-Type"],
    credentials:true
}))
const { connectDB } = require('./database/dbConnection')

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'dist/index.html'))
})
app.use("/api", userRouter); //use router

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {                
    try {
        await connectDB();
        console.log(`Server running on port ${PORT}`);
        
    } catch (error) {
        console.error("Failed to connect to database",error);
        
    }
});
//0wbyljhmeVyLOdEx   