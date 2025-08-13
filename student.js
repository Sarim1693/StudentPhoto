const mongoose=require('mongoose');
const studentSchema= new mongoose.Schema({
    name:{
        type:String,
        required:false
    },
    age:{
        type:Number,
        required:false
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phoneNo:{
        type:Number,
        required:false
    },
    address:{
        type:String,
        required:false
    },
    photo:{
        type:String
    }
});
const Student = mongoose.model('Student', studentSchema);
module.exports=Student;