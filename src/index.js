import app from "./app.js";
import dotenv from 'dotenv';
import connectDB from "./db/connectDB.js";

dotenv.config({
  path: './.env'
});

const PORT = process.env.PORT || 8000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`App listening on PORT: ${PORT}`));
  })
  .catch((error) => {
    console.error('MongoDB Connection error: ', error);
    process.exit(1);
  })


