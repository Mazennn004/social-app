import mongoose, { Schema } from "mongoose";
import { IPost, POST_VISIBILITY } from "../../common";
import FileService from "../../common/Services/uplaod.service";

const fileService = new FileService();

const postSchema = new Schema<IPost>(
  {
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },
    media: {
      type: [
        {
          url: { type: String, required: true },
          key: { type: String, required: true },
          type: { type: String, enum: ["image", "video"], required: true },
        },
      ],
      default: [],
    },
    likes: {
      type: [{ type: Schema.Types.ObjectId, ref: "User" }],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
    visibility: {
      type: String,
      enum: [
        POST_VISIBILITY.everyone,
        POST_VISIBILITY.friends,
        POST_VISIBILITY.onlyme,
      ],
      default: POST_VISIBILITY.everyone,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Virtual: total likes count
postSchema.virtual("likesCount").get(function () {
  return this.likes?.length ?? 0;
});

// Hook: auto-delete S3 media files and comments when a post is deleted
postSchema.post("findOneAndDelete", async function (deletedPost: IPost | null) {
  if (!deletedPost) return;

  // 1. Delete associated comments
  try {
    const Comment = mongoose.model("Comment");
    const result = await Comment.deleteMany({ post: deletedPost._id });
    console.log(`[Post Hook] Deleted ${result.deletedCount} comment(s) for post`);
  } catch (err) {
    console.error("[Post Hook] Failed to delete comments:", err);
  }

  // 2. Delete S3 media files
  if (deletedPost.media && deletedPost.media.length > 0) {
    try {
      await Promise.all(
        deletedPost.media.map((item) => fileService.deleteFile(item.key)),
      );
      console.log(`[Post Hook] Deleted ${deletedPost.media.length} S3 file(s) for post`);
    } catch (err) {
      console.error("[Post Hook] Failed to delete S3 files:", err);
    }
  }
});

const Post: mongoose.Model<IPost> =
  mongoose.models.Post || mongoose.model<IPost>("Post", postSchema);

export default Post;
