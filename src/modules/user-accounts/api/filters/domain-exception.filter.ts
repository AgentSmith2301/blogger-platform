import { Catch, ArgumentsHost, ConflictException, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import {BaseExceptionFilter} from '@nestjs/core'
import {EntityAlreadyDeletedError} from '../../domain/errors/entity-already-deleted.error.js';


@Catch(EntityAlreadyDeletedError)
export class DomainExceptionsConflictFilter extends BaseExceptionFilter {
    catch(exeption: EntityAlreadyDeletedError, host: ArgumentsHost) {
        super.catch(new ConflictException(exeption.message), host);
    }
}





