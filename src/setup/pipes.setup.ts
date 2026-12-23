import { INestApplication, ValidationPipe, BadRequestException } from "@nestjs/common";

export function pipesSetup(app: INestApplication) {
        app.useGlobalPipes(
            new ValidationPipe({
                transform: true, // автоматически преобразовывать входящие данные в нужный тип
                stopAtFirstError: true,
                exceptionFactory: (err) => {
                    return new BadRequestException(err[0].constraints)
                }
            })
        )
    
}