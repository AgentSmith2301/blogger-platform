import { Controller, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { TestingService } from './testing.service.js';

@Controller('testing')
export class TestingController {
    constructor(private service: TestingService) {}
    @Delete('all-data')
    @HttpCode(HttpStatus.NO_CONTENT)
    async deleteAllData() {
        return this.service.clearAllBase()
    }
}
