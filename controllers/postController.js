import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    if (!req.body.message) {
      return res.status(400).json({ message: "Merci d'ajouter un message" });
    }

    const post = await Post.create({
      message: req.body.message,
      author: req.body.author,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la création du post" });
  }
};