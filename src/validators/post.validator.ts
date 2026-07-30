import z from "zod";

export const CreatePostSchema = {
  body: z.object({
    content: z
      .string()
      .min(1, "content is required")
      .max(5000, "content must be at most 5000 characters"),
    tags: z
      .union([
        z.array(z.string()),
        z.string().transform((val) =>
          val
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        ),
      ])
      .optional(),
    visibility: z
      .enum(["everyone", "friends", "onlyme"])
      .optional()
      .default("everyone"),
  }),
};

export type ICreatePost = z.infer<typeof CreatePostSchema.body>;

// ─── Update Post ─────────────────────────────────────────────────────────────
export const UpdatePostSchema = {
  body: z
    .object({
      content: z
        .string()
        .min(1, "content cannot be empty")
        .max(5000, "content must be at most 5000 characters")
        .optional(),
      tags: z
        .union([
          z.array(z.string()),
          z.string().transform((val) =>
            val
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),
          ),
        ])
        .optional(),
      visibility: z.enum(["everyone", "friends", "onlyme"]).optional(),
    })
    .refine((data) => Object.values(data).some((v) => v !== undefined), {
      message: "Provide at least one field to update",
    }),
  params: z.object({
    id: z.string().length(24, "invalid post id"),
  }),
};

export type IUpdatePost = z.infer<typeof UpdatePostSchema.body>;

// ─── Post Params (id only) ────────────────────────────────────────────────────
export const PostParamsSchema = {
  params: z.object({
    id: z.string().length(24, "invalid post id"),
  }),
};
