import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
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
    await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();


