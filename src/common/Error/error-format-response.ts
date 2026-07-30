
export class AppHttpError extends Error{
     public statusCode:number;
     public code:string;
     public details:any;
    constructor(message="Internal Server Error",statusCode=500,code="INTERNAL_SERVER_ERR",details:any=null){
       super(message);
       this.statusCode=statusCode;
       this.code=code;
       this.details=details
    }
}