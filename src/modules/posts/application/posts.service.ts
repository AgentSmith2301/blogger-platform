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

@Injectable()
export class PostsService {
    constructor(
        @InjectModel(Post.name)
        private PostModel: PostModelType,
        private BlogExportQueryService: BlogExportQueryService,
        private PostsQueryRepository: PostsQueryRepository,
        private CommentsExportService : CommentsExportService,
        private PostRepo: PostsRepository,
    ) {}

    async createPost(body: PostsDto): Promise<PostViewDto> { 
        const post: PostDocument = this.PostModel.createInstance(body);
        const blogName: string = await this.BlogExportQueryService.getBlogName(post.blogId)
        const newPostInfo: PostDocument = await this.PostRepo.save(post);
        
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
        
        const [posts, totalCount]: [PostDocument [], number] = await this.PostsQueryRepository.allPostsWithFilter(null , query);
        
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

    async getPostsFromBlogId(blogId: string, query: PostQueryInfo): Promise<PaginatedViewDto<PostViewDto []>> {

        // TODO: подумать как сделать джойн с блогами в монго без отдельного запроса на каждый пост (через агрегацию)
        // ты и так получил название блога , теперь нужно убрать добавление поля blogName в PostViewDto.mapToView 
        // interface PostWithBlogName extend PostDocument {
        //     blogName: string;
        // }

        const [posts, totalCount]: [PostDocument [], number] = await this.PostsQueryRepository.allPostsWithFilter(blogId, query); 
        const result = await Promise.all(posts.map(async(i) => {
            const blogName: string = await this.BlogExportQueryService.getBlogName(i.blogId);
            return PostViewDto.mapToView(i, blogName)
        }))

        if(result.length === 0) throw new NotFoundException('posts with this blogId not faund')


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
