import { model, models, Schema } from "mongoose";

const commentSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    body: {
      type: String,
      required: true,
      trim: true,
      minLength: 3,
      maxLength: 1000,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
    },

    isAccept: {
      type: Boolean,
      default: false,
    },

    isAnswer: {
      type: Boolean,
      default: false,
    },

    mainComment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Comment =
  models.Comment || model("Comment", commentSchema);

export default Comment;