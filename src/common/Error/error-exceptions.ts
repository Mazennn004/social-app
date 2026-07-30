import { AppHttpError } from "./error-format-response";

export class BadRequestException extends AppHttpError{
    constructor(message="Bad Request",code="BAD_REQUEST",statusCode=400,details:any=null){
        super(message,statusCode,code,details)
    }
}
export class ConflictException extends AppHttpError{
    constructor(message="Conflict",code="CONFLICT",statusCode=409,details:any=null){
        super(message,statusCode,code,details)
    }
}
export class UnauthorizedException extends AppHttpError{
    constructor(message="not authorized",code="UNAUTHORIZED",statusCode=401,details:any=null){
        super(message,statusCode,code,details)
    }
}
export class NotFoundException extends AppHttpError{
    constructor(message="Not Found",code="NOT_FOUND",statusCode=404,details:any=null){
        super(message,statusCode,code,details)
    }
}
