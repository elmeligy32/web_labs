const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/courses';

mongoose.connect(uri).then(() => {
  app.listen(port, '0.0.0.0', () => console.log('Listening on ' + port));
}).catch(() => {
  console.error('Database connection failed. Check MONGO_URI.');
  process.exit(1);
});
