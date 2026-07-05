const Student = require("../models/studentmodel");

// Add Student

exports.addStudent = async(req,res)=>{

    try{

        const student = new Student(req.body);

        await student.save();

        res.status(201).json(student);

    }

    catch(error){

        res.status(500).json(error);

    }

};


// Retrieve Students

exports.getStudents = async(req,res)=>{

    try{

        const students = await Student.find();

        res.json(students);

    }

    catch(error){

        res.status(500).json(error);

    }

};


// Update Student

exports.updateStudent = async(req,res)=>{

    try{

        const student = await Student.findByIdAndUpdate(

            req.params.id,

            req.body,

            {new:true}

        );

        res.json(student);

    }

    catch(error){

        res.status(500).json(error);

    }

};


// Delete Student

exports.deleteStudent = async(req,res)=>{

    try{

        await Student.findByIdAndDelete(req.params.id);

        res.json({

            message:"Student Deleted Successfully"

        });

    }

    catch(error){

        res.status(500).json(error);

    }

};