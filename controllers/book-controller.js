const {BookModel,UserModel} = require('../models');

exports.getAllBooks = async(req,res) =>{
    const books = await BookModel.find();

    if(books.length === 0){
        return res.status(404).json({
            success:false,
            message:"No books found"
        })
    }
    return res.status(200).json({
        success:true,
        data:books
    })
}

 
exports.getBookById = async(req,res) =>{
    const {id} = req.params;
    
    const book = await BookModel.findById(id);

    if(!book){
        return res.status(404).json({
            success:false,
            message:"Book not found"
        })
    }
    return res.status(200).json({
        success:true,
        data:book
    })
}
exports.addNewBook = async(req,res) => {
    const {data} = req.body;
    
    if(!data){
        return res.status(400).json({
            success:false,
            message:"Please provide book data to create a book"
        })
    }
    
    
    await BookModel.create(data);
    
    const allBooks = await BookModel.find();

    return res.status(201).json({
        success:true,
        data:allBooks
    })
}


exports.updateBookById = async(req,res) => {
    const {id} = req.params;    
    const {data} = req.body;

    const updateBook = await BookModel.findByIdAndUpdate({_id:id}, data, {new:true});

    return res.status(200).json({
        success:true,
        data:updateBook
    });

}

exports.deleteBookById = async (req, res) => {
    const {id} = req.params;
    const deleteBook = await BookModel.findByIdAndDelete(id);
    
    if(!deleteBook){
        return res.status(404).json({
            success:false,
            message:"Book not found"
        })
        
    }



}

