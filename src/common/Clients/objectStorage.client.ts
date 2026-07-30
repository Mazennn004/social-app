import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { envConfig } from "../../config";
import fs from "fs";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";


abstract class ObjectStorage{
private  client=new S3Client({
    region:envConfig.aws.region,
    credentials:{
        accessKeyId:envConfig.aws.accessKeyId,
        secretAccessKey:envConfig.aws.secretAccessKey
    }
})
private  bucketName=envConfig.aws.bucketName;


async putObject(File:Express.Multer.File,key:string){
const command=new PutObjectCommand({
    Bucket:this.bucketName,
    Key:key,
    Body:fs.createReadStream(File.path),
    ContentType:File.mimetype,
})

return this.client.send(command);
}

async signUrl(key:string,expiresIn:number=3600){
const command=new GetObjectCommand({
    Bucket:this.bucketName,
    Key:key,
})
const url=await getSignedUrl(this.client,command,{expiresIn});
return {url,key}
}

async deleteObject(key:string){
const command=new DeleteObjectCommand({
    Bucket:this.bucketName,
    Key:key,
})
return this.client.send(command);
}
}




export default ObjectStorage