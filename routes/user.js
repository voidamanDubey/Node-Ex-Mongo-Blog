const { Router } = require('express');  
const User = require('../models/user');

const router = Router();

router.get('/signin', (req,res) =>{
    res.render('signin');
});

router.get('/signup', (req,res) =>{
    res.render('signup');
});

router.post('/signup', async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const newUser = await User.create({ fullName, email, password });
        res.redirect('/');
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).send('Error signing up');
    }
});

router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;
        const token = await User.matchPasswordAndGenerateToken(email,password);
        console.log("token: ",token);
        if(!token) return res.status(401).send('Invalid credentials');

        return res.cookie("token",token).redirect('/');
    
    } catch (error) {
        console.error('Signin error:', error);
        res.status(500).render('signin',{err: 'incorrect credentials'})
    }
});

router.get('/signout', (req, res) => {
    res.clearCookie('token').redirect('/');
});
 
module.exports = router;










    // const result = await User.findOne({ email });
        // if (!result) return res.status(401).send('User not found');
        // res.redirect('/');