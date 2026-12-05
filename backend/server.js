const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const app = require('./src/app'); 
const connectDB = require('./src/db/db');

async function startServer() {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log('Server is running on port 3000');
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exitCode = 1;
  }
}

startServer();