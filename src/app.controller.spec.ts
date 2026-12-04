import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
    let appController: AppController;

    beforeEach(async () => {
        const app: TestingModule = await Test.createTestingModule({
            controllers: [AppController],
            providers: [AppService],
        }).compile();

        appController = app.get<AppController>(AppController);
    });

    describe('root', () => {
        it('should return "Hello World!"', () => {
            // expect(appController.getHello()).toBe('Hello World!');

            expect(appController.getHello()).toBe(`<span 
            style="display: flex; 
            justify-content: center; 
            align-items: center; 
            font-size: 50px; 
            font-family: fantasy; 
            height: 121px; 
            color: royalblue; 
            background-color: greenyellow;">
        Hello World!
        </span>` );
        });
    });
});
