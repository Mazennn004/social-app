import z from "zod";

export const CreateCommentSchema = {
    params: z.object({
        postId: z.string().length(24, "invalid post id"),
    }),
    body: z.object({
        content: z
            .string()
            .min(1, "content is required")
            .max(1000, "content must be at most 1000 characters"),
    }),
};

export const PostCommentsParamsSchema = {
    params: z.object({
        postId: z.string().length(24, "invalid post id"),
    }),
};

export const UpdateCommentSchema = {
    params: z.object({
        commentId: z.string().length(24, "invalid comment id"),
    }),
    body: z.object({
        content: z
            .string()
            .min(1, "content is required")
            .max(1000, "content must be at most 1000 characters"),
    }),
};

export const CommentParamsSchema = {
    params: z.object({
        commentId: z.string().length(24, "invalid comment id"),
    }),
};

export type ICreateComment = z.infer<typeof CreateCommentSchema.body>;
export type IUpdateComment = z.infer<typeof UpdateCommentSchema.body>;

