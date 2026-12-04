import { Module } from '@nestjs/common';
import { UsersController } from './api/users.controller.js';
import { UsersService } from './application/users.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './domain/user.entity.js';
import { UsersRepository } from './infrastructure/users.repository.js';
import { UsersQueryRepository } from './infrastructure/users.query-repository.js';


@Module({
    imports:[MongooseModule.forFeature([{name: User.name, schema: UserSchema}])], // позволит инжектировать UserModel в провайдеры в данном модуле
    controllers: [UsersController], 
    providers: [UsersService, UsersRepository, UsersQueryRepository ],
})
export class UserAccountsModule {}



