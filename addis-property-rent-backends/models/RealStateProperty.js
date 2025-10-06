const mongoose = require('mongoose');

const RealStatePropertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: false,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price must be a positive number']
  },
  location: {
    type: String,
    required: false,
    maxlength: [100, 'Location cannot be more than 100 characters']
  },
  bedrooms: {
    type: Number,
    required: false,
    min: [0, 'Bedrooms must be a non-negative number']
  },
  bathrooms: {
    type: Number,
    required: false,
    min: [0, 'Bathrooms must be a non-negative number']
  },
  area: {
    type: Number,
    required: false,
    min: [0, 'Area must be a positive number']
  },
  furnished: {
    type: Boolean,
    default: false
  },
  parking: {
    type: Boolean,
    default: false
  },
  dateAdded: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('RealStateProperty', RealStatePropertySchema);
