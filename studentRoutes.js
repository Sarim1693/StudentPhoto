const express=require('express');
const multer=require('multer');
const router=express.Router();
const student=require('./student');
const storage=multer.memoryStorage();
const upload=multer({storage:storage});
router.post('/create',upload.single('photo'),async (req, res)=>{
    try{
        const {name, age, email, phoneNo, address}=req.body;
        const photoPath=req.file ? req.file.buffer.toString('base64') :null;
        const newStudent= new student({
            name, 
            age, 
            email,
            phoneNo,
            address,
            photo:photoPath
        });
        await newStudent.save();
        console.log('data saved');
        res.status(200).json({message: 'Student record saved successfullly', student:newStudent});
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'});
    }
})
module.exports=router;