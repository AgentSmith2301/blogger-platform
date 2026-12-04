import {DomainError} from './domain.errors.js';

export class EntityAlreadyDeletedError extends DomainError {
    constructor() {
        super('Entity already deleted'); // передаем сообщение в конструктор родительского класса DomainError
    }
}



