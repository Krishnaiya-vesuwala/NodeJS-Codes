const dotenv=require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const http = require('http');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const key = process.env.API_KEY;
if(!key){
    console.log("Key is not provided");
    return
}
const genAI = new GoogleGenerativeAI(key);


const socket = require('socket.io');
const { header } = require('express-validator');

const server = http.createServer(app);
const io = socket(server);

app.use(express.static('./static'));

io.on('connection', (socket) => {
    console.log(`New User is connected:${socket.id}`);
    // console.log(socket);
    socket.on('message', async (data) => {
        try {
            const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
            const result = await model.generateContent(data);
            const respose = await result.response;
            const reply = respose.text();
            console.log(reply);
        } catch (error) {
            console.log(error.message);
        }
    })
    socket.on('disconnect', () => {
        console.log(`User is disconnected:${socket.id}`)
    })
})

server.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT || 3000}`);
});