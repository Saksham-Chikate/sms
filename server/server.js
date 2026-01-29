
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

const uri = "mongodb+srv://admin:admin@mongocluster.kuehilx.mongodb.net/?appName=mongocluster";
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
})

const studentSchema = new mongoose.Schema({
  full_name: { type: String, required: true },
  address: { type: String, required: true },
  phone_numbers: { type: [String], required: true, validate: [val => val.length > 0, 'Phone numbers cannot be empty'] },
  assignment: {
    type: String,
    required: true,
    enum: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Social Studies",
      "History",
      "Geography"
    ]
  },
}, {
  timestamps: true,
});

const Student = mongoose.model('Student', studentSchema);

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

app.post('/api/students', async (req, res) => {
  const { full_name, address, phone_numbers, assignment } = req.body;

  const newStudent = new Student({
    full_name,
    address,
    phone_numbers,
    assignment,
  });

  try {
    await newStudent.save();
    res.json('Student added!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json('Student not found');
    }

    const { full_name, address, phone_numbers, assignment } = req.body;
    student.full_name = full_name;
    student.address = address;
    student.phone_numbers = phone_numbers;
    student.assignment = assignment;

    await student.save();
    res.json('Student updated!');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json('Student deleted.');
  } catch (err) {
    res.status(400).json('Error: ' + err);
  }
});


app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
