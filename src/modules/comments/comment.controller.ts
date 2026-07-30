import { NextFunction, Response, Router } from "express";
import { authenticate, resposneFormatter, validate } from "../../middlewares";
import { IAuth } from "../../common";
import { CreateCommentSchema, PostCommentsParamsSchema } from "../../validators";
import commentService from "./comment.service";

export const commentController = Router();

// POST /api/comments/:postId — Add a comment to a post
commentController.post(
  "/:postId",
  authenticate,
  validate(CreateCommentSchema),
  resposneFormatter(async (req: IAuth, res: Response, next: NextFunction) => {
    const data = await commentService.createComment(req.body, req.params.postId as string, req.user!._id!);
    return { data, message: "Comment added successfully" };
  }),
);

// GET /api/comments/:postId — Get comments for a post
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