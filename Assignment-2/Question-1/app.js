const express=require('express');
const app=express();
const PORT=process.env.PORT || 3000;
const multer=require('multer');
const path='uploads/'
const upload=multer({dest:'./static/uploads'});
const {check,validationResult}=require('express-validator');

// app.use(express.urlencoded({extended:true}));
// app.use(express.json());

// ejs configuration
app.set('view engine','ejs');
app.set('views','views');

app.get('/register',async(req,res)=>{
    res.render('register',{errors:[]})
})
app.use(express.static('./static'));
app.post('/register',upload.fields([
    {name:'pfile',maxCount:1},
    {name:'mfile',maxCount:10}
]),[
    check('username').trim().escape().notEmpty().withMessage('Enter Username'),
    check('email').trim().normalizeEmail().isEmail().withMessage('Enter Email'),
    check('password').isLength({min:4}).withMessage('Enter Password'),
    check('cpassword').custom((value,{req})=>{
        if(value!=req.body.password)
            throw new Error('Passwords are not matched') 
            return true;
        }
        ),
    check('gender').notEmpty().withMessage('Select gender')
],
async(req,res)=>{

    try{
        const errors=validationResult(req);
    if(!errors.isEmpty()){

        return res.render('register',{errors:errors.array()})
    }
    }catch(error){
        throw new Error('Validation Error: ' + error.message);
    }
    const {username,password,cpassword,gender,hobbies}=req.body;
    const data={
        username,
        gender,
        hobbies,
        pfile:path+req.files.pfile[0].filename,
        mfile:path+req.files.mfile.map(file=>path+file.filename)

    }
    // res.send(username+password+cpassword+gender+hobbies);
    res.render('data',{data:data});
})

app.listen(PORT,()=>{
    console.log(`Sever is running on http://localhost:3000/register`);
})