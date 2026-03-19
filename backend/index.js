const express = require("express");
const userRoute = require("./routers/user.router");
const cors = require("cors");


require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 8000;

app.use(express.json()); // used for accepting json request body
app.use(cors())

app.use('/users', userRoute);

app.listen(PORT, () => {
  console.log(`listening to ${PORT}`)
});
