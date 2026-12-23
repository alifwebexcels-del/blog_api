const express = require("express");
const cors = require("cors");
const app = express();

const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Hello! from express server.",
  });
});

app.use("/posts", postRoutes);
app.use("/users", userRoutes);

// app.use((req, res) => {
//   if (res.status === 404) {
//     return res.status(404).json({
//       message: "404! not found!",
//     });
//   }
// });

module.exports = app;
