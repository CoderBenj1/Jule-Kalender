console.log("app.js version 3 loading");

const express = require("express");
const mongoose = require("mongoose");
const ejs = require("ejs")


const app = express();
const PORT = 3000;
const uri = 'mongodb://localhost:27017/julekalender';



let quizzes, answers;
let questions;
app.use(express.static('public'));

app.get("/", async (req, res) => {
    
    res.render("index")
})

app.set("view engine", "ejs")

app.use(express.urlencoded({extended: true}));

app.use(express.static("public"))

function toEmbedUrl(url) {
  const id = new URL(url).searchParams.get("v");
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : "";
}
async function getQuestion(id) {
    const quiz = await quizzes.findOne({_id: "christmas_quiz" });
     return quiz?.questions.find(q => q.id === id);
}
//Administrasjon
app.get("/admin", async (req, res) => {
    res.render("admin")
})



//res.render("index", { totalDays: 24 });


app.get("/pop/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 24) {
    return res.status(404).send("Fant ikke luken");
  }

  try {
    // const question = await getQuestion(id);
    const question = questions[id-1];
    if (!question) res.status(500).send("noe gikk galt");
        console.log(question);
        res.render("pop", {question: {...question}});
  } catch (error) {
    console.error(error);
    res.status(500).send("noe gikk galt!");
  }

  //Hente ut spørsmål basert på dag //id
 
});



async function start() {
    await mongoose.connect(uri);
    quizzes = await mongoose.connection.db
        .collection("quizzes")
        .find({})
        .toArray();
    questions = quizzes[0].questions;
}








app.get("/info", async (req, res) => {
    res.render("info")
})
app.get("/login", async (req, res) => {
    res.render("login")
})

app.get("/pop/:id", (req, res) => {
    const day = req.params.id;
    console.log(req.params);
})
//app.get("/pop", async (req, res) => {
    //res.render("pop")
//})




app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
start().catch(error => {
  console.error("Could not start:", error);
  process.exit(1);
});