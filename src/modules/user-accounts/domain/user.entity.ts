import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Model } from 'mongoose';
import { Name, NameSchema } from './name.schema.js';
import { UpdateUserDto } from '../dto/create-user.dto.js';
import { CreateUserDomainDto } from './dto/create-user.domain.dto.js';
import { EntityAlreadyDeletedError } from './errors/entity-already-deleted.error.js';

// Schema - говорим что этот класс будет использоваться как схема для коллекции в MongoDB
// { timestamps: true }  и что нужно автоматически добавлять поля createdAt и updatedAt
@Schema({ timestamps: true }) 
export class User {

    @Prop({ type: String, required: true }) // говорим что это поле будет храниться в MongoDB как строка и оно обязательно
    login: string;

    @Prop({ type: String, required: true })
    passwordHash: string;

    @Prop({ type: String, required: true })
    email: string;

    @Prop({ type: Boolean, required: true, default: false }) // говорим что это поле будет храниться в MongoDB как булево значение и оно обязательно, по умолчанию false
    isEmailConfirmed: boolean;

    // @Prop(NameSchema) — этот вариант из документации не выполняет проверку внутреннего объекта.
    @Prop({ type: NameSchema }) // говорим что это поле будет храниться в MongoDB как объект NameSchema (это вложенный объект) 
    name: Name; 
    // что бы такой вариант работал, нужно создать отдельную схему для Name и использовать её в качестве типа для поля name.
    // если вложенный объект простой то можно использовать raw({}) вместо отдельной схемы 

    createdAt: Date; // этим свойствам не нужно указывать @Prop, так как они будут автоматически добавляться в схему благодаря { timestamps: true }
    updatedAt: Date;

    @Prop({ type: Date, nullable: true }) // говорим что это поле будет храниться в MongoDB как дата и оно может быть null
    deletedAt: Date | null;


    static createInstance(dto: CreateUserDomainDto): UserDocument {
        const user = new this();
        user.email = dto.email;
        user.passwordHash = dto.passwordHash;
        user.login = dto.login;
        user.isEmailConfirmed = false; // пользователь ВСЕГДА должен после регистрации подтверждить свой Email
        
        user.name = {
            firstName: 'firstName xxx',
            lastName: 'lastName yyy',
        };
        user.deletedAt = null;
        return user as UserDocument; // говорим что возвращаемый тип будет UserDocument, а не просто User , для того что бы TypeScript понимал что это документ Mongoose и у него будут все методы документа
    }

    makeDeleted() {
        if (this.deletedAt !== null) {
            throw new EntityAlreadyDeletedError(); // если пользователь уже удален, то выбрасываем ошибку
        }

        this.deletedAt = new Date();
    }

    update(dto: UpdateUserDto) {
        if (dto.email !== this.email) {
            this.isEmailConfirmed = false;
        }

        this.email = dto.email;
    }
}

// генерируем схему 
export const UserSchema = SchemaFactory.createForClass(User);

//регистрирует методы сущности в схеме
UserSchema.loadClass(User);

//Типизация документа
export type UserDocument = HydratedDocument<User>;

//Типизация модели + статические методы
export type UserModelType = Model<UserDocument> & typeof User;
