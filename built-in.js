const express = require('express');
const app = express();

app.use(express.static('./static'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get('/register', async (req, res) => {

    const first_name=req.query.first_name;
    const last_name=req.query.last_name;
    

    return res.status(200).json({
        first_name,
        last_name,
        message:'Register Successfully'
    });

})

app.post('/register', async (req, res) => {

    const first_name=req.body.first_name;
    const last_name=req.body.last_name;
    const hobbies = req.body.Hobbies;
    const gen = req.body.gen;
    console.log(hobbies);

    return res.status(200).json({
        first_name,
        last_name,
        hobbies,
        gen,
        message:'Register Successfully'
    });

})

app.listen(3000, () => {
    console.log(`server listining on http://localhost:3000`);
});
