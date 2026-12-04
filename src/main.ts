import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
        instrument: ObserveInstrument,
    });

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
    console.log('[BOOT] Starting HTTP server...');
    await app.listen(process.env.PORT ?? 3000);
    console.log('[BOOT] Server started');
}
await bootstrap();
