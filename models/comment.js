const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  content: {
    type: String,
    require: true,
  },
  blogId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "blog",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  }
},{timestamps: true});

const Comments = mongoose.model('comments', commentSchema);

module.exports = Comments;