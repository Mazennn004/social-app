import { NextFunction, Response, Router } from "express";
import {
  authenticate,
  multerrLocal,
  resposneFormatter,
  validate,
} from "../../middlewares";
import { IAuth } from "../../common";
import { CreatePostSchema, PostParamsSchema, UpdatePostSchema } from "../../validators";
import postService from "./post.service";

export const postController = Router();


postController.post(
  "/",
  authenticate,
  multerrLocal().array("media", 5),
  validate(CreatePostSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const files = (req.files as Express.Multer.File[]) ?? [];
    const data = await postService.createPost(req.body, req.user!._id!, files);
    return { data, message: "Post created successfully" };
  }),
);


postController.get(
  "/",
  authenticate,
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const data = await postService.getAllPosts(page, limit);
    return { data, message: "Posts fetched successfully" };
  }),
);


postController.patch(
  "/update/:id",
  authenticate,
  validate(UpdatePostSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await postService.editPost(req.params.id as string, req.user!._id!, req.body);
    return { data, message: "Post updated successfully" };
  }),
);

// DELETE /api/posts/:id — Delete post + S3 media (author only)
postController.delete(
  "/:id",
  authenticate,
  validate(PostParamsSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await postService.deletePost(req.params.id as string, req.user!._id!);
    return { data, message: "Post deleted successfully" };
  }),
);

// PUT /api/posts/:id/like — Toggle like / unlike
postController.put(
  "/:id/like",
  authenticate,
  validate(PostParamsSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await postService.toggleLike(req.params.id as string, req.user!._id!);
    return { data, message: data.liked ? "Post liked" : "Post unliked" };
  }),
);
