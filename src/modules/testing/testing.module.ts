import { Module } from '@nestjs/common';
import { TestingController } from './testing.controller.js';
import { TestingService } from './testing.service.js';
import { TestingRepository } from './testing.repository.js';

@Module({
    controllers: [TestingController],
    providers: [TestingService, TestingRepository],
    // exports:
})
export class TestingModule {}
