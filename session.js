const express=require('express');
const app=express();
const PORT= process.env.PORT || 3000;

const session=require('express-session');

app.use(session({secret:"enc-type",saveUninitialized:false,resave:false}));

app.get('/',(req,res)=>{
    if(req.session.page_views){
        req.session.page_views++;
        res.send("You Visited this page "+req.session.page_views + "   Id"+req.session.id);
    }else{
        req.session.page_views=1;
        req.session.username='abc';
        res.send('Welcome to Session page');
    }
})


app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})

// session.regenerate(callback)
// session.ddestry(callback)
// session.reload(callbak)
// session.save(callback)
// session.touch(): session timing -session interval