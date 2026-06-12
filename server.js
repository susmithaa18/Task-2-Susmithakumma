const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Susmitha", course: "Full Stack" },
    { id: 2, name: "Ravi", course: "AI/ML" }
];
students.push({
    id: 3,
    name: "balu",
    course: "Data science"
});
// GET API
app.get('/students', (req, res) => {
    res.status(200).json(students);
});

// POST API
app.post('/students', (req, res) => {
    const { name, course } = req.body;

    if (!name || !course) {
        return res.status(400).json({
            message: "Name and Course are required"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student Added Successfully",
        student: newStudent
    });
});

// Home Route
app.get('/', (req, res) => {
    res.send("Backend API is Running");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});