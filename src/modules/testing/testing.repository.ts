import { Injectable } from '@nestjs/common';
import {InjectConnection} from '@nestjs/mongoose'
import { type Connection } from 'mongoose'

@Injectable()
export class TestingRepository {
    constructor(
        @InjectConnection()
        private connection: Connection,
    ) {}
    
    // delete data in all base   
    async clearBase() {
        const db = await this.connection.listCollections() ;
        if(db.length <= 0) {
            throw new Error('Ahtung DB not faund') 
        }

        Promise.all(
            db.map( i => {
                this.connection.collection(i.name).deleteMany({})
            })
        )
    }
    
    
}



