const express = require('express');
const router = express.Router();

router.post('/login', (req,res)=>{
    res.json({ message: "Login success" });
});

router.put('/auth/review/:id', (req,res)=>{
    res.json({ message: "Review added" });
});

router.delete('/auth/review/:id', (req,res)=>{
    res.json({ message: "Review deleted" });
});

module.exports = router;
