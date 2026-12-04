import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
    let app: INestApplication<App>;

    beforeEach(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    it('/ (GET)', () => {
        return request(app.getHttpServer())
            .get('/api')
            .expect(200)
            // .expect('Hello World!');
            .expect( `<span 
                    style="display: flex; 
                    justify-content: center; 
                    align-items: center; 
                    font-size: 50px; 
                    font-family: fantasy; 
                    height: 121px; 
                    color: royalblue; 
                    background-color: greenyellow;">
            Hello World!
            </span>`)
    });

    afterEach(async () => {
        await app.close();
    });
});
