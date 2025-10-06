const express = require('express');
const router = express.Router();
const RealStateProperty = require('../models/RealStateProperty');

// @route   POST /api/realstate
// @desc    Create a new real state property
// @access  Public
router.post('/realstate', async (req, res) => {
  try {
    // Create a new property with the request body data
    const property = await RealStateProperty.create(req.body);
    
    // Return the created property with status 201 (Created)
    res.status(201).json({
      success: true,
      data: property
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      
      return res.status(400).json({
        success: false,
        error: messages
      });
    }
    
    // Handle other errors
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

// @route   POST /api/realstate/bulk
// @desc    Create multiple real state properties
// @access  Public
router.post('/realstate/bulk', async (req, res) => {
  try {
    // Check if request body is an array
    if (!Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        error: 'Request body must be an array of properties'
      });
    }
    
    // Create multiple properties with the request body data
    const properties = await RealStateProperty.insertMany(req.body);
    
    // Return the created properties with status 201 (Created)
    res.status(201).json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      
      return res.status(400).json({
        success: false,
        error: messages
      });
    }
    
    // Handle other errors
    res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
});

module.exports = router;
