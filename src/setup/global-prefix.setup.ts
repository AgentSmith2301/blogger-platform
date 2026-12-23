import { INestApplication } from "@nestjs/common";

export function globalPrefix(app: INestApplication) {
    //специальный метод, который добавляет ко всем маршрутам /api
    app.setGlobalPrefix('api');
}