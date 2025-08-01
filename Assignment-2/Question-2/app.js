const express=require('express');
const app=express();
const PORT=process.env.PORT || 3000;
const session=require('express-session');// It will enable req.session for all routes

//session Storage in file

// const FileStore=require('session-file-store')(session);
// app.use(session({
//     store:new FileStore(),
//     secret:'mysecret',
//     resave:false,
//     saveUninitialized:false,
//     cookie:{
//         maxAge:1000*60*60*24 // 1 day
//     }
// }))

// redis storage
const RedisStore = require('connect-redis').default;
const { createClient } = require('redis');

// Initialize Redis client
const redisClient = createClient();
redisClient.connect().catch(console.error);

// Setup session with Redis
const sessionMiddleware = session({
  store: new RedisStore({
    client: redisClient,
    prefix: 'sess:',
  }),
  secret: 'mySecretKey',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 1, // 1 hour
  },
});

app.use(sessionMiddleware);


app.use(express.urlencoded({extended:true}));
app.use(express.json());

// ejs configuration
app.set('view engine','ejs');
app.set('views','views');

app.get('/login',async(req,res)=>{
    res.render('login');
})

app.post('/login',async(req,res)=>{
    const {username,password}=req.body;
    if(username && password){
        req.session.user={username:username};
        res.send(username + ' logged in successfully');
    }
})

app.listen(PORT,()=>{
    console.log(`Sever is running on http://localhost:3000/register`);
})