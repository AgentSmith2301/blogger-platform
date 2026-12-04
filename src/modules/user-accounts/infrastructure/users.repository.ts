import { InjectModel } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { User, type UserDocument, type UserModelType } from '../domain/user.entity.js';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersRepository {
    //инжектирование модели через DI
    constructor(@InjectModel(User.name) private UserModel: UserModelType) {}

    async findById(id: string): Promise<UserDocument | null> {
        return this.UserModel.findOne({
            _id: id,
            deletedAt: null,
        });
    }

    async save(user: UserDocument) {
        await user.save();
    }

    async findOrNotFoundFail(id: string): Promise<UserDocument> {

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new NotFoundException('user not found');
        }
        const user = await this.UserModel.findById(id);

        if (!user) {
            //TODO: replace with domain exception
            throw new NotFoundException('user not found');
        }

        return user;
    }

    async isLoginOrEmailUnik(email: string, login: string): Promise<boolean> {
        const result = await this.UserModel.find({$or:[{email}, {login}]});

        if(result.length >= 1) {
            return false
        } else {
            return true
        }

    }



}
