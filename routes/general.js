const express = require('express');
const router = express.Router();

let books = {
    "1": { author: "A", title: "Book A", reviews: {} },
    "2": { author: "B", title: "Book B", reviews: {} }
};

router.get('/', (req,res)=> res.json(books));

router.get('/isbn/:id', (req,res)=>{
    res.json(books[req.params.id]);
});

router.get('/author/:author', (req,res)=>{
    let result = {};
    Object.keys(books).forEach(k=>{
        if(books[k].author === req.params.author){
            result[k]=books[k];
        }
    });
    res.json(result);
});

router.get('/title/:title', (req,res)=>{
    let result = {};
    Object.keys(books).forEach(k=>{
        if(books[k].title === req.params.title){
            result[k]=books[k];
        }
    });
    res.json(result);
});

router.get('/review/:id', (req,res)=>{
    res.json(books[req.params.id].reviews);
});

module.exports = router;
