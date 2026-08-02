import { NextFunction, Response, Router } from "express";
import { authenticate, resposneFormatter, validate } from "../../middlewares";
import { IAuth } from "../../common";
import { CreateCommentSchema, PostCommentsParamsSchema, UpdateCommentSchema, CommentParamsSchema } from "../../validators";
import commentService from "./comment.service";

export const commentController = Router();


commentController.post(
  "/:postId",
  authenticate,
  validate(CreateCommentSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await commentService.createComment(req.body, req.params.postId as string, req.user!._id!);
    return { data, message: "Comment added successfully" };
  }),
);


commentController.get(
  "/:postId",
  authenticate,
  validate(PostCommentsParamsSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const data = await commentService.getPostComments(req.params.postId as string, page, limit);
    return { data, message: "Comments fetched successfully" };
  }),
);


commentController.patch(
  "/update/:commentId",
  authenticate,
  validate(UpdateCommentSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await commentService.editComment(req.params.commentId as string, req.user!._id!, req.body);
    return { data, message: "Comment updated successfully" };
  }),
);


commentController.delete(
  "/:commentId",
  authenticate,
  validate(CommentParamsSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await commentService.deleteComment(req.params.commentId as string, req.user!._id!);
    return { data, message: "Comment deleted successfully" };
  }),
);


commentController.patch(
  "/:commentId/like",
  authenticate,
  validate(CommentParamsSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await commentService.toggleLike(req.params.commentId as string, req.user!._id!);
    return { data, message: data.liked ? "Comment liked" : "Comment unliked" };
  }),
);