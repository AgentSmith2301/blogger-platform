import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Post, PostDocument, type PostModelType } from '../domain/posts.entity.js';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { QueryFilter } from 'mongoose';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';
import { PostQueryInfo } from '../api/imput-dto/post.input.query-dto.js';

@Injectable()
export class PostsQueryRepository {
    constructor(
        @InjectModel(Post.name)
        private PostModel: PostModelType,
    ) {}

    async getById(id: string): Promise<PostDocument | null> {
        if(!mongoose.Types.ObjectId.isValid(id)) throw new BadRequestException('not korekt id')
        return this.PostModel.findOne({_id:id, deletedAt: null});
    }

    async allPosts(query: PostQueryInfo): Promise<[PostDocument [], number]> {
        let filter: QueryFilter<Post> = {deletedAt: null}
        
        const allPosts: PostDocument [] = await this.PostModel
            .find(filter)
            .sort({[query.sortBy]: query.sortDirection})
            .skip(query.calculateSkip())
            .limit(query.pageSize)

        const count: number = await this.PostModel.countDocuments(filter)
        let result: [PostDocument [] , number] = [allPosts, count]
        return result
    }
}
