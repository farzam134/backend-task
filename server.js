const express = require('express');
const app = express();
const port = 3000;

require('dotenv').config();

const connectDB = require('./config/db');
connectDB();

app.use(express.json()); 

const taskRoutes = require('./routes/taskRoutes');

app.use('/api', taskRoutes);

app.get('/', (req, res) => {
    res.send('Hello World');
});



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});



