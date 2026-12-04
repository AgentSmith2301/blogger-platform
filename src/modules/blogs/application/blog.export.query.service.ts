import { Injectable } from '@nestjs/common';
import {blogsExportQueryRepository} from '../infrastructure/blogs.export.query-repository.js'

@Injectable()
export class BlogExportQueryService {
    constructor(
        private blogsExportQueryRepository: blogsExportQueryRepository
    ) {}

    async getBlogName(id: string): Promise<string> {

        return await this.blogsExportQueryRepository.getBlogNameFromId(id);

    }



}