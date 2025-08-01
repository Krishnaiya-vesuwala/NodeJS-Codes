const express = require('express');
const app = express();
const {check,validationResult}=require('express-validator');


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', 'views');

// Routes
app.get('/login', (req, res) => {
     res.render('form', { errors: [] }); 
});

// app.post('/login',[
//     check("email").trim().escape().notEmpty().withMessage("Enter Email"),
//     check("password").trim().escape().notEmpty().withMessage("Enter Password")
// ]
//     , async (req, res) => {
//         const errors=validationResult(req);
//         if(!errors.isEmpty()){
//             return res.render("form",{errors:errors.array()});
//         }
//     const { email, password } = req.body;
//     // Handle login logic here
//     res.send(`Email: ${email}, Password: ${password}`);
// });

app.get('/contact', (req, res) => {
    res.render('contact', { errors: [] });  
})

app.post('/contact',[check("email").trim().escape().notEmpty().withMessage("Enter Email"),
check("password").trim().escape().notEmpty().withMessage("Enter Password")],
async (req, res) => {
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.json({errors:errors.array()});
    }
    const { email, password } = req.body;
    // Handle contact form submission logic here
    return res.json({message: `Email: ${email}, Password: ${password}`},{errors:errors.array()});
})

// Start server
app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000/login`);
});
