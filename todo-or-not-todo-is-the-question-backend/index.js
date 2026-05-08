const express = require('express');
const cors = require('cors');

require('dotenv').config();

const sequelize = require('./config/database');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/todos', require('./routes/todoRoute'));

app.get('/', (req, res) => {
    res.send('Welcome to the Todo API');
});

sequelize.sync({ alter: true }).then(() => {
    app.listen(process.env.PORT, () => 
        console.log(`Server running on port ${process.env.PORT}`)
    );
});