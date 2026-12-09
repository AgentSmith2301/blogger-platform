import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    console.error('[BOOT 1] Before NestFactory.create');

    const app = await NestFactory.create(AppModule);

    console.error('[BOOT 2] After NestFactory.create');
    
    app.enableCors(); // разрешаем кросс-доменные запросы (CORS) для всех маршрутов и методов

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

    console.error('[BOOT 3] Before app.listen');

    await app.listen(process.env.PORT ?? 3000);

    console.error('[BOOT 4] After app.listen');
}
await bootstrap();
