import mongoose from "mongoose";
import {
  BadRequestException,
  IComment,
  NotFoundException,
} from "../../common";
import { CommentRepository, PostRepository } from "../../db";
import { ICreateComment } from "../../validators";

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
}

export default new CommentService();
