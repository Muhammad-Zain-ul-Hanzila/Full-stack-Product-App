const express = require("express");
const cors = require("cors");
const AppDataSource = require("./config/data-source");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", require("./routes/productRoutes"));

const PORT = 5000;

AppDataSource.initialize()
  .then(() => {
    console.log(" Database connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log(err));