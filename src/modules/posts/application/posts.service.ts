import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { PostsRepository } from '../infrastructure/posts.repository.js';
import { Post, PostDocument, type PostModelType } from '../domain/posts.entity.js';
import { InjectModel } from '@nestjs/mongoose';
import { PostsDto } from '../dto/posts.dto.js';
import { PostViewDto } from '../api/view-dto/post.view-dto.js';
import {BlogExportQueryService} from '../../blogs/application/blog.export.query.service.js';
import {PostsQueryRepository} from '../infrastructure/posts.query-repository.js'
import { PostQueryInfo } from '../api/imput-dto/post.input.query-dto.js';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';
import {CommentsExportService} from '../../comments/application/comments-export.service.service.js'
import { CommentQueryParams } from '../../comments/api/imput-dto/comment.query-dto.js';

const inspectDependency = (value: unknown) => {
    if (value === undefined) return 'undefined';
    if (value === null) return 'null';

    const dependency = value as {
        constructor?: { name?: string };
        modelName?: string;
    };

    return {
        type: typeof value,
        constructor: dependency.constructor?.name,
        modelName: dependency.modelName,
    };
};

@Injectable()
export class PostsService {
    constructor(
        // private PostRepo: PostsRepository,
        @InjectModel(Post.name)
        private PostModel: PostModelType,
        @Inject(BlogExportQueryService)
        private BlogExportQueryService: BlogExportQueryService,
        @Inject(PostsQueryRepository)
        private PostsQueryRepository: PostsQueryRepository,
        @Inject(CommentsExportService)
        private CommentsExportService : CommentsExportService,
        @Inject(PostsRepository)
        private PostRepo: PostsRepository,
    ) {
        console.error('[DI CHECK] PostsService', {
        PostModel: inspectDependency(this.PostModel),
        BlogExportQueryService: inspectDependency(this.BlogExportQueryService),
        PostsQueryRepository: inspectDependency(this.PostsQueryRepository),
        CommentsExportService: inspectDependency(this.CommentsExportService),
        PostRepo: inspectDependency(this.PostRepo),
        });
    }

    async createPost(body: PostsDto): Promise<PostViewDto> { 
        const post: PostDocument = this.PostModel.createInstance(body);
        const newPostInfo: PostDocument = await this.PostRepo.save(post);
        const blogName: string = await this.BlogExportQueryService.getBlogName(post.blogId)
        
        return PostViewDto.mapToView(newPostInfo, blogName)
    }

    async getPostById(id: string): Promise<PostViewDto> {
        const post: PostDocument | null = await this.PostsQueryRepository.getById(id);

        if(!post) {
            throw new NotFoundException('post with this id not faund')
        }

        const blogName: string = await this.BlogExportQueryService.getBlogName(post.blogId)
        return PostViewDto.mapToView(post, blogName)
    }

    async allPosts(query: PostQueryInfo): Promise<PaginatedViewDto<PostViewDto []>> {
        
        const [posts, totalCount]: [PostDocument [], number] = await this.PostsQueryRepository.allPosts(query);
        
        const result = await Promise.all(posts.map(async(i) => {
            const blogName: string = await this.BlogExportQueryService.getBlogName(i.blogId);
            return PostViewDto.mapToView(i, blogName)
        }))


        return PaginatedViewDto.mapToView({
            items: result, 
            page: query.pageNumber, 
            size: query.pageSize, 
            totalCount 
        })

    }

    async deletePost(id: string): Promise<void> {
        const post: PostDocument | null = await this.PostsQueryRepository.getById(id);
        if(!post) {
            throw new NotFoundException('post with this id not faund')
        }

        post.makeDeleted()
        await this.PostRepo.save(post)
    }

    async updatePost(id: string, body: PostsDto): Promise<void> {
        const post: PostDocument | null = await this.PostsQueryRepository.getById(id);
        if(!post) throw new NotFoundException('post with this id not faund')
        post.title = body.title;
        post.shortDescription =body.shortDescription;
        post.content = body.content;
        post.blogId = body.blogId;


        await this.PostRepo.save(post)
    }

    async getCommentFromPostId(postId: string, query: CommentQueryParams) {
        return this.CommentsExportService.getCommentFromPostId(postId, query)
    }

}
