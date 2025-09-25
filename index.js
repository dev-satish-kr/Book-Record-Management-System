const express = require('express');
const {users} = require('./data/users.json');
const {books} = require('./data/books.json');

// importing routes

const userRoutes = require('./routes/users');
const booksRoutes = require('./routes/books');

const app = express();

const Port = 8001;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: "Hello from the server side"
    });
});

app.use('/users', userRoutes);
app.use('/books', booksRoutes);

 



app.use((req, res, next) => {
    res.status(404).json({
        message: "This route does not exist"
    });
});



app.listen(Port, () => {
    console.log(`Server is running at port ${Port}`);
});