export class DomainError extends Error {
    constructor(message: string) {
        super(message); // передаем сообщение в конструктор родительского класса Error
        this.name =  new.target.name; // устанавливаем имя ошибки в соответствии с именем класса, который наследует DomainError
        // new.target — специальное метасвойство JavaScript, которое позволяет узнать, какой именно конструктор был вызван оператором new.
        // new.target — ссылка на конструктор .
        // new.target.name — имя этого конструктора.
        
    }
}