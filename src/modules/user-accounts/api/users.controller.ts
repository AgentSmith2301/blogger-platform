import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    Post,
    Query,
    UseFilters,
} from '@nestjs/common';
import { UsersQueryRepository } from '../infrastructure/users.query-repository.js';
import { UserViewDto } from './view-dto/users.view-dto.js';
import { UsersService } from '../application/users.service.js';
import { GetUsersQueryParams } from './input-dto/get-users-query-params.input-dto.js';
import { PaginatedViewDto } from '../../../core/dto/base.paginated.view-dto.js';
import { CreateUserInputDto } from './input-dto/users.input-dto.js';
import { DomainExceptionsConflictFilter } from './filters/domain-exception.filter.js';

@Controller('users')
export class UsersController {
    constructor(
        private usersQueryRepository: UsersQueryRepository,
        private usersService: UsersService,
    ) {}

    @Get()
    async getAll( @Query() query: GetUsersQueryParams): Promise<PaginatedViewDto<UserViewDto[]>> {
        return this.usersQueryRepository.getAll(query);
    }

    @Get(':id')
    async getById(@Param('id') id: string): Promise<UserViewDto> {
        return this.usersQueryRepository.getByIdOrNotFoundFail(id);
    }

    @Post()
    async createUser(@Body() body: CreateUserInputDto): Promise<UserViewDto> {
        const userId = await this.usersService.createUser(body);

        return this.usersQueryRepository.getByIdOrNotFoundFail(userId);
    }

    
    @Delete(':id')
    @UseFilters(DomainExceptionsConflictFilter)
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteUser(@Param('id') id: string): Promise<void> {
        return this.usersService.deleteUser(id);
    }
}

