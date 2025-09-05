const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/task1db")

.then(async()=>{
    const Student = mongoose.model("Student",{name:String, age:Number, city:String});
        await Student.create({name:"Manoj", age:22, city:"Coimbatore"});
        await Student.create({name:"Ragul", age:25, city:"Chennai"});
        await Student.create({name:"Priya", age:19, city:"Coimbatore"});
        await Student.create({name:"Karthik", age:28, city:"Bangalore"});
        await Student.create({name:"Divya", age:21, city:"Coimbatore"});
        await Student.create({name:"Sneha", age:18, city:"Chennai"});
    console.log("Students inserted!");
    
    const allstudent= await Student.find();
    console.log("All Students : ", allstudent);

    const cbe= await Student.find({city:"Coimbatore"});
    console.log("Students in CBE : ", cbe);

    const age = await Student.find({age : {$gte :21}});
    console.log("Students greater than or equal to age 21 : ", age);

    const sort = await Student.find().sort({age:1});
    console.log("Students in Ascending order of Age : ",sort);

    await Student.updateOne({name:"Karthik"}, {city:"Hyderabad"});
    console.log("Karthik's city updated!");

    await Student.updateOne({name:"Divya"}, {age:23});
    console.log("Divya's age updated!");

    await Student.deleteMany({age: {$lt : 20}});
    console.log("Deleted Students whose age is less than 20.");

    const final=await Student.find();
    console.log("Final list of Students : ", final);

    await mongoose.disconnect();
})
.catch(err=>console.error(err));   