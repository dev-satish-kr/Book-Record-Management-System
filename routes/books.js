const express = require('express');
const {books} = require('../data/books.json');
const { getAllBooks, getBookById, createBook, updateBookById, addNewBook, deleteBookById } = require('../controllers/book-controller');

const router = express.Router();

/**
  * Routes :/books
  * Method : GET
  * Description : Get all books
  * Access : Public
  * Parameters : none
  */

// router.get('/', (req, res) => {
//     res.status(200).json({
//         success: true,
//         data: books
//     });
// });
router.get('/', getAllBooks);


/**
 * Routes :/books/:id
 * Method : GET
 * Description : Get single book by id
 * Access : Public
 * Parameters : id  
 */

// router.get("/:id", (req, res) => {
//     const {id} = req.params;
//     const book = books.find((each) => each.id == id);
    
//     if(!book){
//         return res.status(404).json({
//             success:false,
//             message:"Book Not found"
//         })
//     }
//     return res.status(200).json({
//         success:true,
//         data:book
//     })

// });

router.get('/:id', getBookById);

/**
 * Routes :/books
 * Method : POST
 * Description : Create a new book
 * Access : Public
 * Parameters : None 
 */

// router.post('/',(req,res) => {
//     const {id,name,author,genre,price,publisher}=req.body;
//     const book = books.find((each)=>each.id == id);

//     if(book){
//         return res.status(404).json({
//             success: false,
//             message:"Book exits with the given id "
//     })
//     }
//     const newBook = books.push({id,name,author,genre,price,publisher})
//     return res.status(201).json({
//         success:true,
//         data:newBook
//     })

// })

router.post('/', addNewBook);

/**
 * Routes :/books/id
 * Method : PUT
 * Description : Updating a book by their id
 * Access : Public
 * Parameters : id
 */

// router.put('/:id', (req, res) => {
//     const { id } = req.params;
//     // Accept book fields directly from req.body
//     const bookIndex = books.findIndex((each) => each.id == id);

//     if (bookIndex === -1) {
//         return res.status(404).json({
//             success: false,
//             message: "Book not found for the given id"
//         });
//     }

//     // Update the book object in place
//     books[bookIndex] = {
//         ...books[bookIndex],
//         ...req.body,
//     };

//     return res.status(200).json({
//         success: true,
//         data: books[bookIndex]
//     });
// });

router.put('/:id', updateBookById);

/**
 * Routes :/books/id
 * Method : DELETE
 * Description : Deleting a book by their id
 * Access : Public
 * Parameters : id
 */

// router.delete('/:id', (req, res) => {
//     const { id } = req.params;
//     const book = books.find((each) => each.id == id);
//     if (!book) {
//         return res.status(404).json({
//             success: false,
//             message: "Book not found for the given id"
//         });
//     }
//     const index = books.indexOf(book);
//     books.splice(index, 1);

//     return res.status(200).json({
//         success: true,
//         data: book
//     });
// }); 
router.delete('/:id',deleteBookById);

module.exports = router;
