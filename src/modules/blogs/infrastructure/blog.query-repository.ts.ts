import { Injectable, NotFoundException } from '@nestjs/common';
import {BlogViewDto} from '../api/view-dto/blog.view-dto.js'
import { type BlogModelType, Blog } from '../domain/blogs.entity.js'
import { InjectModel } from '@nestjs/mongoose';
import { BlogInputQueryParams } from '../api/input-dto/blog.input.query-params-dto.js';
import { QueryFilter } from 'mongoose';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';

@Injectable()
export class BlogQueryRepository {

    constructor(
        @InjectModel(Blog.name)
        private BlogModel: BlogModelType
    ) {}

    async getAll(query: BlogInputQueryParams): Promise<PaginatedViewDto<BlogViewDto[]>> {
        
        let filter : QueryFilter<Blog> = {
            deletedAt: null,
        } 

        if (query.searchNameTerm) {
            filter.name = { $regex: query.searchNameTerm, $options: 'i' };
        }

        const blogs = await this.BlogModel.find(filter)
            .sort({[query.sortBy]: query.sortDirection})
            .skip(query.calculateSkip()) 
            .limit(query.pageSize);

        const totalCount = await this.BlogModel.countDocuments(filter);
        const items = blogs.map(BlogViewDto.mapToView);

        return PaginatedViewDto.mapToView({
            items,
            totalCount,
            page: query.pageNumber,
            size: query.pageSize,
        });

    }


    async getByIdOrErrorNotFaund(id: string) {
        const blog = await this.BlogModel.findOne({_id: id, deletedAt: null})

        if(!blog) {
            throw new NotFoundException('blog with this id not faund')
        } 

        return BlogViewDto.mapToView(blog)
    }

}
