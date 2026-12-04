import {DomainError} from './domain.errors.js';

export class BlogAlreadyDeletedError extends DomainError {
    constructor() {
        super('Blog already deleted'); // передаем сообщение в конструктор родительского класса DomainError
    }
}