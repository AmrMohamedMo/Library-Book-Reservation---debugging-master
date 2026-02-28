const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  addedAt: {
    type: Date,
    default: Date.now(),
  },
}, { timestamps: true } );


const Book = mongoose.model("Book", bookSchema);
// best practice
// module.exports = mongoose.model("Book", bookSchema);
module.exports = Book;
