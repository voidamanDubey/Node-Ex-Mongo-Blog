const { Router } = require('express');  
const Blog = require('../models/blog');
const multer = require('multer');
const path = require('path');
const Comment = require('../models/comment');

const router = Router();


const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, path.resolve(`./public/uploads/`));
    },
    filename: function(req, file, cb){
        const filename = `${Date.now()}-${file.originalname}`;
        cb(null,filename);
    }
});

const upload = multer({storage: storage});

router.get('/add-new', (req, res) => {
    res.render('addBlog',{
        user: req.user,
    }); 
});

router.get('/:id',async (req,res)=>{
    const blog = await Blog.findById(req.params.id).populate('createdBy');  
    const comments = await Comment.find({blogId: req.params.id}).populate('createdBy');
    res.render('blog',{
        user: req.user,
        blog: blog,
        comments,
    });
});

router.post('/add-new', upload.single("coverImage"), async (req, res) => {
    const {title, body} = req.body;
    const blog = await Blog.create({
        body,
        title,
        createdBy: req.user._id,
        coverImgUrl: `/uploads/${req.file.filename}`
    });
    return res.redirect(`/blog/${blog._id}`);
});

router.post('/comment/:id', async (req, res) => {
    try {
        await Comment.create({
            content: req.body.content,
            blogId: req.params.id,  // ✅ Corrected from req.params.blogId
            createdBy: req.user._id,
        });
        return res.redirect(`/blog/${req.params.id}`);
    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error");
    }
});




module.exports = router;
