// // Import express
const express = require('express')

// cors is imported
const cors = require('cors')

// Mongoose is being imported
const mongoose = require('mongoose');


// Connecting mongoose to the database
mongoose.connect("mongodb://localhost:27017/AuthenticationDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("Connection Error: ", err));


// create express app
const app = express();
const port = 7777;
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {

    res.send("api is ready for use now");
})

app.listen(port, ()=> {

    console.log(`Server is up and running on port, ${port}`);
})

// const mongoose = require('mongoose');

// mongoose.connect('mongodb://127.0.0.1:27017/mydatabase')
// .then(() => {
//     console.log('MongoDB connected successfully');
// })
// .catch((err) => {
//     console.log('Connection error:', err);
// });