import {Controller, Post, Get, Body, Param, Query} from '@nestjs/common';
import {BlogsService} from '../../blogs/application/blogs.service.js'
import { BlogViewDto } from '../../blogs/api/view-dto/blog.view-dto.js';
import { PostsService } from '../application/posts.service.js';
import { PostViewDto } from './view-dto/post.view-dto.js';
import { PostQueryInfo } from './imput-dto/post.input.query-dto.js';
import { PostsImputDto } from './imput-dto/posts.imput-dto.js';
import { PostsQueryRepository } from '../infrastructure/posts.query-repository.js';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';

@Controller('blogs/:blogId/posts')
export class BlogPostController {
    
    constructor(
        private PostService: PostsService,

    ) {}
    
    @Get()
    async getPostsFromBlogId(
            @Param('blogId') id: string,
            @Query() query: PostQueryInfo
        ): Promise<PaginatedViewDto<PostViewDto []>> {
            return this.PostService.getPostsFromBlogId(id, query)
    }
    
    @Post()
    async createPostInBlog(
            @Param('blogId') id: string,
            @Body() body: Omit<PostsImputDto, 'blogId'>
        ): Promise<PostViewDto> {
            return this.PostService.createPost({
                title: body.title,
                shortDescription: body.shortDescription,
                content: body.content,
                blogId: id
            }) 
    }


}













