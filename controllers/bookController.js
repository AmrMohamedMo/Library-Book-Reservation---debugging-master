const Book = require("../models/Book");

// const reserveBooks = async (req, res) => {
//   const { bookIds } = req.body;
//   const reservedCount = 0;
//   bookIds.forEach(async (id) => {
//     await Book.findByIdAndUpdate(id, { isAvailable: false });
//     reservedCount++;
//   });
//   res.status(201).json({ msg: "Books reserved successfully", count: reservedCount });
// };




const reserveBooks = async ( req, res ) => {
  try {
    const { bookIds } = req.body;


    const result = await Book.updateMany(
      {
        _id: { $in: bookIds },
        isAvailable: true
      }, 
      { isAvailable: false }
    );

    res.status( 201 ).json( {
      msg: "Books processed",
      count: result.modifiedCount 
    } );
  } catch ( error ) {
    res.status( 500 ).json( { msg: error.message } );
  }
};

// const deleteBook = async (req, res) => {
//   const { id } = req.params;

//   const deletedBook = await Book.findByIdAndRemove(id);

//   if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
//   res.status(200).json({ msg: "Book deleted" });
// };



const mongoose = require( 'mongoose' );

const deleteBook = async ( req, res ) => {
  try {
    const { id } = req.params;


    if ( !mongoose.Types.ObjectId.isValid( id ) ) {
      return res.status( 400 ).json( { msg: "Invalid Book ID format" } );
    }

    const deletedBook = await Book.findByIdAndDelete( id );

    if ( !deletedBook ) {
      return res.status( 404 ).json( { msg: "Book not found" } );
    }

    res.status( 200 ).json( { msg: "Book deleted successfully" } );

  } catch ( error ) {
    console.error( error );
    res.status( 500 ).json( { msg: "Server error", error: error.message } );
  }
};
module.exports = { reserveBooks, deleteBook };
