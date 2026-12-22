// Import the Express module
const express = require('express');

// Create an instance of an Express application
const app = express();

// Define a route for the root URL ('/')
app.get('/', (req, res) => {
  // Send a response with the text 'Hello World!'
  res.send('Hello World!');
});

// Start the server and listen on port 3000
app.listen(3000, () => {
  // Log a message to the console when the server starts successfully
  console.log('Server running on port 3000');
});
