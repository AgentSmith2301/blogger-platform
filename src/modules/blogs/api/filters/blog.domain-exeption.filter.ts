import {ArgumentsHost, Catch, ConflictException} from '@nestjs/common'
import {BaseExceptionFilter} from '@nestjs/core'
import {BlogAlreadyDeletedError} from '../../domain/errors/blog-already-deleted.errors.js'

@Catch(BlogAlreadyDeletedError)
export class DomainExceptionsConflictFilter extends BaseExceptionFilter {
    catch(exception: BlogAlreadyDeletedError, host: ArgumentsHost) {
        super.catch(new ConflictException(exception.message), host)
    }
}

