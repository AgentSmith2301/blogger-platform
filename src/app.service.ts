import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
    getHello(): string {
        return `<span 
            style="display: flex; 
            justify-content: center; 
            align-items: center; 
            font-size: 50px; 
            font-family: fantasy; 
            height: 121px; 
            color: royalblue; 
            background-color: greenyellow;">
        Hello World!
        </span>`;

        // return 'Hello World!';
    }
}
