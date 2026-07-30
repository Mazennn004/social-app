import mongoose from "mongoose";
import {
  BadRequestException,
  IComment,
  NotFoundException,
  UnauthorizedException,
} from "../../common";
import { CommentRepository, PostRepository } from "../../db";
import { ICreateComment, IUpdateComment } from "../../validators";

class CommentService {
  constructor(
    private commentRepo: CommentRepository = new CommentRepository(),
    private postRepo: PostRepository = new PostRepository(),
  ) {}

  async createComment(
    body: ICreateComment,
    postId: string,
    userId: mongoose.Types.ObjectId,
  ) {
    const { content } = body;

    // Verify post exists
    const post = await this.postRepo.findDocumentById(
      new mongoose.Types.ObjectId(postId)
    );

    if (!post || post.isDeleted) {
      throw new NotFoundException("Post not found");
    }

    const comment = await this.commentRepo.createDocument({
      author: userId,
      post: new mongoose.Types.ObjectId(postId),
      content,
    } as unknown as IComment);

    if (!comment) throw new BadRequestException("Failed to add comment", "SERVER_ERROR", 500);
    
    return comment;
  }

  async getPostComments(postId: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    
    // Verify post exists
    const post = await this.postRepo.findDocumentById(
      new mongoose.Types.ObjectId(postId)
    );

    if (!post || post.isDeleted) {
      throw new NotFoundException("Post not found");
    }

    const filters = { post: new mongoose.Types.ObjectId(postId), isDeleted: false };

    const [comments, total] = await Promise.all([
      this.commentRepo.findCommentsWithAuthor(filters, skip, limit),
      this.commentRepo.countComments(filters),
    ]);

    return {
      comments,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async editComment(
    commentId: string,
    userId: mongoose.Types.ObjectId,
    body: IUpdateComment,
  ) {
    const comment = await this.commentRepo.findDocumentById(
      new mongoose.Types.ObjectId(commentId),
    );

    if (!comment) throw new NotFoundException("Comment not found");

    if (comment.author.toString() !== userId.toString()) {
      throw new UnauthorizedException("You are not allowed to edit this comment");
    }

    const updated = await this.commentRepo.findByIdAndUpdateDocument(
      new mongoose.Types.ObjectId(commentId),
      { $set: body },
      { returnDocument: "after" },
    );

    return updated;
  }

  async deleteComment(commentId: string, userId: mongoose.Types.ObjectId) {
    const comment = await this.commentRepo.findDocumentById(
      new mongoose.Types.ObjectId(commentId),
    );

    if (!comment) throw new NotFoundException("Comment not found");

    if (comment.author.toString() !== userId.toString()) {
      throw new UnauthorizedException("You are not allowed to delete this comment");
    }

    await this.commentRepo.findByIdAndDeleteDocument(
      new mongoose.Types.ObjectId(commentId),
    );

    return { deleted: true };
  }

  async toggleLike(commentId: string, userId: mongoose.Types.ObjectId) {
    const comment = await this.commentRepo.findDocumentById(
      new mongoose.Types.ObjectId(commentId),
    );

    if (!comment) throw new NotFoundException("Comment not found");

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const alreadyLiked = comment.likes?.some(
      (id) => id.toString() === userObjectId.toString(),
    );

    const updated = await this.commentRepo.findByIdAndUpdateDocument(
      new mongoose.Types.ObjectId(commentId),
      alreadyLiked
        ? { $pull: { likes: userObjectId } }
        : { $addToSet: { likes: userObjectId } },
      { returnDocument: "after" },
    );

    return {
      liked: !alreadyLiked,
      likesCount: updated?.likes?.length ?? 0,
    };
  }
}

export default new CommentService();
