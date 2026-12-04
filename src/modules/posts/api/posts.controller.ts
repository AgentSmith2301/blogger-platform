import { Controller, Post, Get, Delete, Put, Body, Param, Query, HttpStatus, HttpCode, UseFilters } from '@nestjs/common';
import { PostsService } from '../application/posts.service.js';
import { PostsImputDto } from './imput-dto/posts.imput-dto.js';
import { PostViewDto } from './view-dto/post.view-dto.js';
import { PostQueryInfo } from './imput-dto/post.input.query-dto.js';
import { DomainExceptionsConflictFilter } from './filters/post.domain-exception.filter.js';
import { CommentQueryParams } from '../../comments/api/imput-dto/comment.query-dto.js';

@Controller('posts')
export class PostsController {

    constructor(
        private PostsService: PostsService
    ) {}

    @Get()
    async allPosts(@Query() query: PostQueryInfo) {
        return this.PostsService.allPosts(query) 
    }

    @Get(':id')
    async getPostFromId(@Param('id') id: string): Promise<PostViewDto> {
        return this.PostsService.getPostById(id);
    }

    @Get(':postId/comments')
    async getCommentWithPostId(@Param('postId') postId: string, @Query() query: CommentQueryParams) {
        // в query мы получаем CommentQueryParams , а не PostQueryInfo , потому что будут искаться комментарии , а не посты 
        return this.PostsService.getCommentFromPostId(postId, query)
    }

    @Post()
    async createPost(@Body() body: PostsImputDto): Promise<PostViewDto> {
        return this.PostsService.createPost(body)
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @Put(':id')
    async updatePost(@Body() body: PostsImputDto, @Param('id') id: string) {
        return this.PostsService.updatePost(id, body)
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @UseFilters(DomainExceptionsConflictFilter)
    @Delete(':id')
    async deletePostFromId(@Param('id') id: string) {
        return this.PostsService.deletePost(id)
    }



}
