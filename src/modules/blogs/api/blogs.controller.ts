import { Controller, Get, Post, Put, Delete, Body, Query, Param, HttpStatus, HttpCode, UseFilters } from '@nestjs/common';
import {BlogsService} from '../application/blogs.service.js'
import { BlogInputDto } from './input-dto/blog.input-dto.js';
import { BlogViewDto } from './view-dto/blog.view-dto.js';
import {BlogQueryRepository} from '../infrastructure/blog.query-repository.ts.js'
import { BlogInputQueryParams } from './input-dto/blog.input.query-params-dto.js';
import { DomainExceptionsConflictFilter } from './filters/blog.domain-exeption.filter.js';

@Controller('blogs')
export class BlogsController {
    
    constructor( 
        private BlogService: BlogsService,
        private BlogQueryRepository: BlogQueryRepository
    ) {}

    @Get()
    async getAllBlogs(
        @Query() query: BlogInputQueryParams
    ) {
        
        return this.BlogQueryRepository.getAll(query)
        
    }

    @Get(':id')
    async getBlogFromId(
        @Param('id') id: string
    ) {
        return this.BlogQueryRepository.getByIdOrErrorNotFaund(id)
    }

    @Post()
    async createBlog(@Body() body: BlogInputDto): Promise<BlogViewDto> {
        
        const blogId: string = await this.BlogService.createBlog(body);     
        return this.BlogQueryRepository.getByIdOrErrorNotFaund(blogId)
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @UseFilters(DomainExceptionsConflictFilter)
    @Delete(':id')
    async deleteBlog(@Param('id') id: string): Promise<void> {
        return this.BlogService.deleteBlog(id)
    }

    @HttpCode(HttpStatus.NO_CONTENT)
    @Put(':id')
    async updateBlog(@Param('id') id: string, @Body() body: BlogInputDto) : Promise<void> {
        return this.BlogService.updateBlog(id, body)

    }


}






