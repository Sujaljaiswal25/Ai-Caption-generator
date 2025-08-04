const postModel = require("../models/post.models");
const generateCaption = require("../service/ai.service");
const { uploadImage } = require("../service/store.service");
const { v4: uuidv4 } = require("uuid");

async function createPostController(req, res) {
  const file = req.file;

  // console.log(file);
  // console.log(req)
  const base64Image = Buffer.from(file.buffer).toString("base64");

  const caption = await generateCaption(base64Image);
  const result = await uploadImage(file.buffer, `${uuidv4()}`);


  const post = await postModel.create({
    caption: caption,
    image: result.url,
    user: req.user._id,
  });

  res.status(201).json({
    message: "Post created successfully",
    post,
  });
}

module.exports = {
  createPostController,
};
