require('dotenv').config();

const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

//connecting to the database
mongoose.connect(process.env.MONGO_URL).then(e => console.log('Connected to MongoDB'));

//imports
const Blog = require('./models/blog.js');
const userRoute = require('./routes/user.js');
const blogRoute = require('./routes/blog.js');
const { checkForAuthenticationCookie } = require('./middlewares/authentication.js');

//initializing express
const app = express();
const PORT = process.env.PORT || 8000;

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'));
app.use(express.static(path.resolve('./public')));

//setting up the view engine
app.set('view engine','ejs');
app.set('views',path.resolve('./views'));


app.use('/user',userRoute);
app.use('/blog',blogRoute);

app.get("/test", (req, res) => {
    res.send("Server is working!");
  });

app.get('/', async (req,res) =>{
    const allBlogs = await Blog.find({});
    res.render('home', {
        user: req.user,
        blogs: allBlogs  // Change 'blog' to 'blogs'
     });
})

//listening to the port
app.listen(PORT , () =>{
    console.log(`Server Started at PORT: ${PORT}`)
})