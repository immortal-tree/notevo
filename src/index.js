require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());

const notesRouter = require("./routes/notes");
const usersRouter = require("./routes/users");

app.use("/notes", notesRouter);
app.use("/users", usersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));