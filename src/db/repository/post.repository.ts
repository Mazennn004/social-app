import { BaseRepository } from "./base.repository";
import { IPost } from "../../common";
import postModel from "../models/post.model";

class PostRepository extends BaseRepository<IPost> {
    constructor() {
        super(postModel);
    }

    findPostsWithAuthor(filters: object, skip: number, limit: number) {
        return this.model
            .find(filters)
            .populate("author", "name username profilephoto")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
    }

    countPosts(filters: object) {
        return this.model.countDocuments(filters);
    }
}

export default PostRepository;
