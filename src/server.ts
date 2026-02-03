import 'dotenv/config';
import express from 'express'
import cors from "cors"
import path from "path"
import fs from "fs"
import connectDB from './config/db';




const app= express();


//****************Middleware *********************//
app.use(
    cors({
        origin:process.env.CLIENT_URL || "*",
        credentials:true,
        methods:["GET", "POST", "DELETE","PUT","PATCH"],
        allowedHeaders:["Content-Type", "Authorization"]
    })
)

app.use(express.json())



//***************************************************** */

//Connect to the database
/*connectDB();*/

//Route declaration
app.use("/api/upload", photoEngine);




//************************START SERVER************************** */
const port = process.env.PORT ? Number (process.env.PORT): 8000;


app.listen(port, ()=>{
    console.log(`Server is running on PORT ${port}`)
})
