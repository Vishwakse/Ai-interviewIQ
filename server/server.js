import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
// import cookieParser from 'cookie-parser'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import  authRouter from './routes/auth.js'
import userRouter from './routes/user.js'
import interviewRouter from './routes/interview.js'
import http from 'http'
import { Server } from 'socket.io'
import dns from 'node:dns'
import { profile } from 'node:console'
import interviewSocket from './sockets/interviewSocket.js'
import { socketMiddleware } from './middlewares/socketMiddleware.js'
// import multer from 'multer'
// // import { Transform } from 'stream';

// import path from 'path';
// import fs from 'fs';
// import { Readable, Transform } from 'stream'
// import { pipeline } from 'stream/promises'

dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config()

const app=express()
// const upload=multer({storage:multer.memoryStorage()})//uses for RAM storage


// app.post("/upload",upload.single("screenshot"),async (req,res)=>{
// console.log(req.file,"file uploaded")
// const folder="./photos"

// if(!fs.existsSync(folder)){
//     fs.mkdirSync(folder)
// }
// try{
//     const timeStamp = `${Date.now()}-${req.file.originalname}`

//     console.log(timeStamp,"timeStamp")
//     const destination=path.join(folder, timeStamp);

//     console.log(destination,"destination")



//     const readableStream = Readable.from(req.file.buffer);
//     const writableStream = fs.createWriteStream(destination); 
    
//     await pipeline (readableStream, writableStream);

//     res.status(201).json({ 
//         message: 'ok',
//         filename:timeStamp
//      });
    
// }catch(err){
//     console.error(err);
//     res.status(500).json({ message: 'Error uploading file' });
// }
// })


// app.post("/transform",async(req,res)=>{

//     try{
//         const transformStream = new Transform({
//         transform : (chunk,encoding,cb)=>{

//             const upperCaseChunk = chunk.toString().toUpperCase()
//             console.log(upperCaseChunk,'upper case chunk')

//             cb(null,upperCaseChunk)

//         }
//     })


//     const readStream = fs.createReadStream("students.txt","utf-8")

//     const writeStream = fs.createWriteStream("studentsInUpperCase.txt")

//     await pipeline(
//         readStream,
//         transformStream,
//         writeStream,
//         (err)=>{

//             if(err){

//                 console.log(err,'error in callback')
//             }else{
//                 console.log("no error")
//             }
//             // throw new Error(err)
//         }
//     )


//     res.status(201).json({message : "Transformed"})

//     }catch(err){

//         console.log(err,'error ')
//         res.status(500).json({message : "Cannor transform"})
//     }

    
// })



app.use(cors())
app.use(express.json())

const Db_Uri=process.env.Db_Uri
mongoose.connect(Db_Uri).then(()=>{
    console.log("DB connected")
}).catch((err)=>{
    console.log(err.message)
})


app.use("/auth",authRouter)
app.use("/user",userRouter)
app.use("/interview",interviewRouter)

//creating server for socket.io
const server = http.createServer(app)


// creating instance for socket.io 
const io = new Server(server,{
    cors:"*",
    methods : ["GET","POST"]
})

//creating io middleware to get data
io.use((socket,next)=>socketMiddleware(socket,next))

// once io connection is established executes callback
io.on("connection",(socket)=>{
    console.log(socket.id,'socket connected')
    
    interviewSocket(socket)
})


const port=process.env.PORT
server.listen(port,()=>{
    console.log(`server running on ${port}`)
})