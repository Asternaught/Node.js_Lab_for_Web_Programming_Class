import express from "express";
const app = express();
const port = 3000;

app.use(express.static("public"));

app.set("view engine", "ejs");

app.get("/", (rec, res) => {
  // res.send("Hello CodeSandbox!");
  // res.sendFile("public/index.html", { root: __dirname });
  res.render("index");
});

app.get("/about", (rec, res) => {
  res.render("about");
});

app.get("/searchTeam", (rec, res) => {
  res.render("searchTeam");
});

app.listen(port, () => {
  console.log(`Sandbox listening on port ${port}`);
});

import services from "./serviceRouter";
app.use("/service", services);
