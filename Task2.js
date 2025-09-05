const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/task2db")

.then(async()=>{
    const Student = mongoose.model("Student",{name:String, age:Number, city:String});
        await Student.create({name:"Manoj", age:22, city:"Mumbai"});
        await Student.create({name:"Ragul", age:25, city:"Chennai"});
        await Student.create({name:"Priya", age:30, city:"Coimbatore"});
        await Student.create({name:"Karthik", age:28, city:"Bangalore"});
        await Student.create({name:"Divya", age:21, city:"Coimbatore"});
        await Student.create({name:"Sneha", age:18, city:"Chennai"});
        await Student.create({name:"Dhachu", age:29, city:"Hyderabad"});
        await Student.create({name:"Manju", age:23, city:"Mumbai"});
    console.log("Students inserted!");

    const chennai = await Student.find({$or : [{city:"Chennai"},{age: {$lt : 21}}]});
    console.log("Students in chennai or Their age is 21 :",chennai);

    const cbe = await Student.find({$and: [{ city: "Coimbatore" },{ age: { $gte: 22 } }]});
    console.log("Students in Coimbatore and age >= 22 :", cbe);

    const field = await Student.find({},{name:1, _id:0}).sort({age:-1});
    console.log("Descending sort : ", field);

    const young= await Student.find().sort({age:1}).limit(2);  
    console.log("Youngest Two :", young);   

    await Student.updateMany({city:"Chennai"}, {city:"chennai (Tamil Nadu)"});  
    console.log("City updated!");

    await Student.updateMany({city:"Coimbatore"}, {$inc:{age:2}});
    console.log("Age updated!")

    await Student.deleteMany({age: {$gt : 26}});
    console.log("Deleted Students whose age is greater than 26.");

    const final=await Student.find({},{name:1, city:1, _id:0});
    console.log("Final list of Students : ", final);
    
    await mongoose.disconnect();
})
.catch(err=>console.error(err));   


    