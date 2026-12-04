import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserAccountsModule } from './modules/user-accounts/userAccounts.module.js';
import { MongooseModule } from '@nestjs/mongoose';
import {TestingModule} from './modules/testing/testing.module.js'
import { BlogsModule } from './modules/blogs/blogs.module.js';
import { PostsModule } from './modules/posts/posts.module.js';
import { CommentsModule } from './modules/comments/comments.module.js';
import {ConfigModule, ConfigService} from '@nestjs/config'

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
    imports: [
        UserAccountsModule,
        BlogsModule,
        TestingModule,
        PostsModule,
        CommentsModule,
        // Загружаем переменные окружения
        ConfigModule.forRoot({isGlobal: true}), // для того что бы можно было использовать ConfigService в любом месте приложения (получить данные из .env файла)
        MongooseModule.forRootAsync({
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                uri: configService.get<string>('MONGO_URI'),
            }),
        }),
    ],
    controllers: [AppController],
    providers: [AppService],
    
})
export class AppModule {}

// ============================

