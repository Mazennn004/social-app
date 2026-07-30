 import { Model,MongooseBaseQueryOptions,QueryFilter,QueryOptions,Types, UpdateQuery } from "mongoose";
 import mongodb from "mongodb";
 export abstract class BaseRepository<T>{

    constructor(protected readonly model:Model<T>){
    }
     createDocument(data:T):Promise<T | null>{
        return this.model.create(data); 
    }

    findDocumentById(id:Types.ObjectId,select={}):Promise<T|null>{
        return this.model.findById(id).select(select)
    }
    findAllDocuments(filters:QueryFilter<T>,select:string | readonly string[] | Record<string, number | boolean | string | object>={}):Promise<T[]>{
        return this.model.find(filters).select(select)
    }
    findOneDocument(filters:QueryFilter<T>,select:string | readonly string[] | Record<string, number | boolean | string | object>={}):Promise<T|null>{
        return this.model.findOne(filters).select(select)
    }
 
    findByIdAndUpdateDocument(id:Types.ObjectId,data:UpdateQuery<T>,options:QueryOptions<T>={}):Promise<T|null>{
        return this.model.findByIdAndUpdate(id,data,options);
    }
    findByIdAndDeleteDocument(id:Types.ObjectId,options:QueryOptions<T>={}):Promise<T|null>{
        return this.model.findByIdAndDelete(id,options)
    }
    deleteAllDocuments(filters:QueryFilter<T>,options:(mongodb.DeleteOptions & MongooseBaseQueryOptions<T>) | null={}){
        return this.model.deleteMany(filters,options)
    }
}
export default BaseRepository