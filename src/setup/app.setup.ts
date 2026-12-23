import { INestApplication } from "@nestjs/common";
import {pipesSetup} from './pipes.setup.js'
import { globalPrefix } from "./global-prefix.setup.js";

export function appSetup(app: INestApplication) {
    // разрешаем кросс-доменные запросы (CORS) для всех маршрутов и методов
    app.enableCors(); // пока корсы не содержат особых настроек и мы можем держать эту строку здесь 
    pipesSetup(app)
    globalPrefix(app)
}