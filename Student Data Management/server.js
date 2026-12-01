const express = require("express");
const mongoose = require("mongoose");
const Student = require("./MODELS/Student");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "PUBLIC")));
// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log(err);
});

//app.get("/", (req, res) => {
   // res.send("Student API is Running");
//});
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
app.put("/students/:id", async (req, res) => {
    try {

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

app.delete("/students/:id", async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);


        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });

        }


        await student.deleteOne();


        res.json({
            message: "Student deleted successfully"
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});