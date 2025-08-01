const mongoose=require('mongoose');
mongoose.connect("mongodb+srv://krishnaiyavesuwalamscit22:vXf0HSReUSbVCJ24@blogsite.3f1eisk.mongodb.net/?retryWrites=true&w=majority&appName=BlogSite")
.then(()=>console.log('Connected'))
const db = mongoose.connection;
//mongoose.set('useFindAndModify', false);
db.on('error', console.error.bind(console, 'connection error:'));
module.exports=mongoose