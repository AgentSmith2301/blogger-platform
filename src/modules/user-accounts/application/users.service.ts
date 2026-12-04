import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument, type UserModelType } from '../domain/user.entity.js';
import { CreateUserDto, UpdateUserDto} from '../dto/create-user.dto.js';
import bcrypt from 'bcrypt';
import { UsersRepository } from '../infrastructure/users.repository.js';

@Injectable()
export class UsersService {
    constructor(
        //инжектирование модели в сервис через DI
        @InjectModel(User.name)
        private UserModel: UserModelType,
        private usersRepository: UsersRepository,
    ) {}

    async createUser(dto: CreateUserDto): Promise<string> {
        // проверка на уникальность login или email 
        const isLoginUnik: boolean = await this.usersRepository.isLoginOrEmailUnik(dto.email, dto.login);

        if(!isLoginUnik) {
            throw new BadRequestException('User with this login or email already exists');
        }

        //TODO: move to brypt service
        const passwordHash = await bcrypt.hash(dto.password, 10);

        // в нутри метода createInstance мы вызываем new this() , это создает документ и у него уже есть _id
        const user: UserDocument = this.UserModel.createInstance({
            email: dto.email,
            login: dto.login,
            passwordHash: passwordHash,
        });

        // если при сохранение произойдет ошибка то код дальше не пойдет и мы не отправим обратно _id (строка ниже) 
        await this.usersRepository.save(user);

        return user._id.toString();
    }

    async updateUser(id: string, dto: UpdateUserDto): Promise<string> {
        const user = await this.usersRepository.findOrNotFoundFail(id);

        user.update(dto);

        await this.usersRepository.save(user);

        return user._id.toString();
    }

    async deleteUser(id: string) {
        const user = await this.usersRepository.findOrNotFoundFail(id);
        user.makeDeleted();

        await this.usersRepository.save(user);
    }
}
