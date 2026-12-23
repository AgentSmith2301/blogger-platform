import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import {appSetup} from './setup/app.setup.js'

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    
    // делаем декомпозицию , функция appSetup вызывает все настройки для приложения 
    appSetup(app)
    await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();





