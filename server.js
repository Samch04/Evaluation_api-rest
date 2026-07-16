import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { createPost } from "./controllers/postController.js";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.send("Serveur démarré avec succès !");
});

app.post("/api/posts", createPost);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connecté à la base de données MongoDB");
    app.listen(PORT, () => {
      console.log(`Serveur démarré avec succès sur le port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erreur de connexion à la base de données:", error);
    process.exit(1);
  });