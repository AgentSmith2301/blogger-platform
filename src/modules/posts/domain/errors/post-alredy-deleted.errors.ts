import { DomainError } from "./domain.errors.js";

export class PostAlreadyDeletedError extends DomainError {
    constructor() {
        super('Post is already deleted');    
    }
}