import { BaseRepository } from "./base.repository";
import { IComment } from "../../common";
import commentModel from "../models/comment.model";

class CommentRepository extends BaseRepository<IComment> {
    constructor() {
        super(commentModel);
    }

    findCommentsWithAuthor(filters: object, skip: number, limit: number) {
        return this.model
            .find(filters)
            .populate("author", "name username profilephoto")
            .populate("likes", "name username profilephoto")
            .sort({ createdAt: -1 }) // Newest first
            .skip(skip)
            .limit(limit);
    }

    countComments(filters: object) {
        return this.model.countDocuments(filters);
    }
}

export default CommentRepository;
