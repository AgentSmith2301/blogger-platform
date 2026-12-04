import { Injectable } from '@nestjs/common';
import { TestingRepository } from './testing.repository.js';

@Injectable()
export class TestingService {
    constructor( private repository: TestingRepository) {}

    async clearAllBase() {
        this.repository.clearBase()
    }
}
