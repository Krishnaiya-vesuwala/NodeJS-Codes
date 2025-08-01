const express = require('express');
const app = express();
const bookRoutes=require('./routes/bookRoutes')

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// we can set prefix
app.use(bookRoutes);

// $env:PORT=3000
app.listen(process.env.PORT || 3000, (err) => {
    console.log("App is running on port no PORT.")
});