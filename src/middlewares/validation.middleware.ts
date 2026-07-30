import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodType } from "zod";
import { BadRequestException } from "../common";

type RequestKey = keyof Request;
type SchemaType = Partial<Record<RequestKey, ZodType>>;
const validate = (schema: SchemaType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const validationErrors: string[] = [];
    for (const key in schema) {
      const validkey = key as RequestKey;
      const result = schema[validkey]?.safeParse(req[validkey]);
      if (!result?.success) {
        result?.error?.issues.forEach((issue) =>
          validationErrors.push(issue.message),
        );
      }
    }

    if (validationErrors.length > 0) {
      throw new BadRequestException(
        validationErrors.join(","),
        "VALIDATION_ERROR",
        400,
        { validationErrors },
      );
    }
    next();
  };
};
export default validate;
