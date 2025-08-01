const express=require('express');
const app=express();
const socketio=require('socket.io');
const http=require('http');

const server=http.createServer(app);
const io=socketio(server);

app.use(express.static('./static'));

// app.get('/',(req,res)=>{
//     res.sendFile(__dirname+'/static/index.html');
// });

// socket for client
//io for all clients

// Built in event for socket.io
io.on('connection',(socket)=>{
    console.log(`New user is connected:${socket.id}`);

    // custom event for socket.io
    socket.on('recieved message',(data)=>{
        console.log(`message recieved from ${socket.id}:${data}`);
        io.emit('recieved message',data);
    });
    socket.on('disconnect',()=>{
        console.log(`client is disconnected:${socket.id}`);
    })
})

server.listen(process.env.PORT || 3000,()=>{
    console.log(`Server is running on http://localhost:${process.env.PORT || 3000}`);
})