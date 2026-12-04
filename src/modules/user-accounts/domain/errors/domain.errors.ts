export class DomainError extends Error {
    constructor(message: string) {
        super(message); // передаем сообщение в конструктор родительского класса Error
        this.name =  new.target.name; // устанавливаем имя ошибки в соответствии с именем класса, который наследует DomainError
    }
}