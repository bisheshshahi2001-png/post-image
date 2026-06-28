const express = require('express')
const postModel = require('../models/post.model')
const app = express();
const multer = require('multer')
const uploadFile = require('../services/storage.services')

app.use(express.json());
const upload = multer({
    storage: multer.memoryStorage()
});


app.post('/create-post', upload.single('image') ,async (req, res) => {
    const data = req.body 
    const file = req.file
    const result = await uploadFile(req.file.buffer)
     const post = await postModel.create({
        image: result.url,
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: 'note created successfully',
        post: post
    })
})

app.get('/post', async(req, res) => {
    const post = await postModel.find()
    res.status(200).json({
        message: 'note fetch succesfully',
        post: post
    })
})

app.delete('/post/:id', async(req, res) => {
    const id = req.params.id
    await postModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message: 'note deleted sucessfully'
    })
})




module.exports = app;