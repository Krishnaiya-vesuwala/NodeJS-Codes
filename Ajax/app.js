const express = require('express');
const app = express();

app.use(express.static('./static'));

app.get('/data', async (req, res) => {
    res.send('Form Data');
})

app.listen(3000, () => {
    console.log(`server is running on http://localhost:3000`);
})

// template engine 
// framework for frontend
//jam stack [Ajax]-javascript apis,markup,security and scalability

//Task
//Ajax call
//jQuery call