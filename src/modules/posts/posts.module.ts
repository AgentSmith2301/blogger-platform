import { Module } from '@nestjs/common';
import { PostsController } from './api/posts.controller.js';
import { PostsService } from './application/posts.service.js';
import { PostsRepository } from './infrastructure/posts.repository.js';
import { PostsQueryRepository } from './infrastructure/posts.query-repository.js';
import { MongooseModule } from '@nestjs/mongoose';
import { Post, PostsSchema } from './domain/posts.entity.js';
import { BlogsModule } from '../blogs/blogs.module.js';
import { CommentsModule } from '../comments/comments.module.js';
import { BlogPostController } from './api/blog.post.controller.js';

@Module({
    imports: [MongooseModule.forFeature([{name: Post.name, schema: PostsSchema}]), BlogsModule, CommentsModule], 
    controllers: [PostsController, BlogPostController],
    providers: [PostsService, PostsRepository, PostsQueryRepository]
})
export class PostsModule {}

