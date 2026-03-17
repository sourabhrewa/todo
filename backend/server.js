require("dotenv").config(); 
// const dns = require("dns")
// dns.setServers(["1.1.1.1", "8.8.8.8"]);
const express = require("express");

const app = express(); //initialize express

const userRouter = require("./routes/route");

app.use(express.json()) //to enable app to send json data/ to be used after app creation

const { connectDB } = require('./database/dbConnection')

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