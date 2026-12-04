import {Catch, ArgumentsHost, ConflictException} from '@nestjs/common'
import {BaseExceptionFilter} from '@nestjs/core'
import { PostAlreadyDeletedError } from '../../domain/errors/post-alredy-deleted.errors.js'

@Catch(PostAlreadyDeletedError)
export class DomainExceptionsConflictFilter extends BaseExceptionFilter {
    catch(exception: PostAlreadyDeletedError, host: ArgumentsHost) {
        super.catch(new ConflictException(exception.message), host)
    }
}




