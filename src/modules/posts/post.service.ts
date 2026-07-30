import mongoose from "mongoose";
import {
  BadRequestException,
  FileService,
  IMediaItem,
  IPost,
  NotFoundException,
  UnauthorizedException,
} from "../../common";
import { PostRepository } from "../../db";
import { ICreatePost, IUpdatePost } from "../../validators";

class PostService {
  constructor(
    private postRepo: PostRepository = new PostRepository(),
    private fileService: FileService = new FileService(),
  ) {}

  async createPost(
    body: ICreatePost,
    userId: mongoose.Types.ObjectId,
    files: Express.Multer.File[],
  ) {
    const { content, tags, visibility } = body;

    const media: IMediaItem[] = await Promise.all(
      files.map(async (file) => {
        const [fileType] = file.mimetype.split("/");
        if (!["image", "video"].includes(fileType)) {
          throw new BadRequestException(
            `File type "${file.mimetype}" is not allowed. Only images and videos are supported.`,
          );
        }
        const key = `social/posts/${userId}/${Date.now()}-${file.filename}`;
        const { url } = await this.fileService.uploadFile(file, key);
        return { url, key, type: fileType as "image" | "video" };
      }),
    );

    const post = await this.postRepo.createDocument({
      author: userId,
      content,
      media,
      tags: tags ?? [],
      visibility,
    } as unknown as IPost);

    if (!post) throw new BadRequestException("Failed to create post", "SERVER_ERROR", 500);
    return post;
  }

  async getAllPosts(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    const filters = { isDeleted: false };

    const [posts, total] = await Promise.all([
      this.postRepo.findPostsWithAuthor(filters, skip, limit),
      this.postRepo.countPosts(filters),
    ]);

    return {
      posts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async editPost(
    postId: string,
    userId: mongoose.Types.ObjectId,
    body: IUpdatePost,
  ) {
    const post = await this.postRepo.findDocumentById(
      new mongoose.Types.ObjectId(postId),
    );

    if (!post) throw new NotFoundException("Post not found");

    if (post.author.toString() !== userId.toString()) {
      throw new UnauthorizedException("You are not allowed to edit this post");
    }

    const updated = await this.postRepo.findByIdAndUpdateDocument(
      new mongoose.Types.ObjectId(postId),
      { $set: body },
      { returnDocument: "after" },
    );

    return updated;
  }

  async deletePost(postId: string, userId: mongoose.Types.ObjectId) {
    const post = await this.postRepo.findDocumentById(
      new mongoose.Types.ObjectId(postId),
    );

    if (!post) throw new NotFoundException("Post not found");

    if (post.author.toString() !== userId.toString()) {
      throw new UnauthorizedException("You are not allowed to delete this post");
    }

    
    await this.postRepo.findByIdAndDeleteDocument(
      new mongoose.Types.ObjectId(postId),
    );

    return { deleted: true };
  }

  async toggleLike(postId: string, userId: mongoose.Types.ObjectId) {
    const post = await this.postRepo.findDocumentById(
      new mongoose.Types.ObjectId(postId),
    );

    if (!post) throw new NotFoundException("Post not found");

    const userObjectId = new mongoose.Types.ObjectId(userId);
    const alreadyLiked = post.likes?.some(
      (id) => id.toString() === userObjectId.toString(),
    );

    const updated = await this.postRepo.findByIdAndUpdateDocument(
      new mongoose.Types.ObjectId(postId),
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

export default new PostService();
