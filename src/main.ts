import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    console.log('[BOOT 1] Starting NestJS...');
    const app = await NestFactory.create(AppModule, {
        instrument: ObserveInstrument,
    });

    console.log('[BOOT 2] AppModule initialized');

    // добавляем глобальный пайп валидации, который будет проверять все входящие данные на соответствие DTO
    app.useGlobalPipes(
        new ValidationPipe({
            transform: true, // автоматически преобразовывать входящие данные в нужный тип
            stopAtFirstError: true,
            exceptionFactory: (err) => {
                return new BadRequestException(err[0].constraints)
            }
        })
    )

    //специальный метод, который добавляет ко всем маршрутам /api
    app.setGlobalPrefix('api');
    console.log('[BOOT 3] Starting HTTP server...');
    await app.listen(process.env.PORT ?? 3000);
    console.log('[BOOT 4] Server started');
}
await bootstrap();
