import { Injectable } from '@nestjs/common';
import { Post, PostDocument, type PostModelType } from '../domain/posts.entity.js';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class PostsRepository {
    constructor(
        @InjectModel(Post.name)
        private PostModel: PostModelType
    ) {}

    async save(post: PostDocument): Promise<PostDocument> {
        const result = await post.save()
        return result
    }
}
