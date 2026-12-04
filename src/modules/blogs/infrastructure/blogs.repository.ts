import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {Blog, BlogDocument, type BlogModelType} from '../domain/blogs.entity.js'
import { InjectModel } from '@nestjs/mongoose';
import mongoose from 'mongoose';

@Injectable()
export class BlogsRepository {
    constructor( 
        @InjectModel(Blog.name)
        private BlogModel: BlogModelType,
    
    ) {}

    async save(blog: BlogDocument) {
        await blog.save()
    }

    async findByIdOrNotFound(id: string) {

        if(!mongoose.Types.ObjectId.isValid(id)) {
            throw new BadRequestException('not korekt id');
        }

        const blog = await this.BlogModel.findById(id);

        if(!blog) {
            throw new NotFoundException('blog not found');
        }

        return blog;
    }

}
