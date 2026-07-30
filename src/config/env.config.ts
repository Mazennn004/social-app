import { config } from "dotenv";
config({ path: [`.${process.env.APP_ENV}.env`, ".env"] })


const envConfig = {
    app: {
        port: process.env.PORT || 3000,
        name: process.env.APP_NAME || "Social App",
        env: process.env.APP_ENV || "dev"
    },
    database:{
        uri:process.env.DATABASE_URL ?? "mongodb://localhost:27017/social_app_dev",
    },
    encryption:{
        key: process.env.ENCRYPTION_KEY ?? "key1234key123",
        iv_length: process.env.IV_LENGTH ?? "16",
    },
    jwt:{
        access_token_admin:process.env.JWT_ACCESS_ADMIN || "admin_access_token",
        refresh_token_admin:process.env.JWT_REFRESH_ADMIN || "admin_refresh_token",
        access_token_user:process.env.JWT_ACCESS_USER || "user_access_token",
        refresh_token_user:process.env.JWT_REFRESH_USER || "user_refresh_token",
        access_expiry:process.env.JWT_ACCESS_EXPIRY || "1d",
        refresh_expiry:process.env.JWT_REFRESH_EXPIRY || "7d"
    },
    SMTP:{
        host:process.env.SMTP_HOST || "gmail",
        auth:{
            user:process.env.SMTP_USER || "",
            pass:process.env.SMTP_PASS || ""
        },
    },
    aws:{
        accessKeyId:process.env.AWS_ACCESS_KEY ?? "",
        secretAccessKey:process.env.AWS_SECRET_KEY ?? "",
        bucketName:process.env.S3_BUCKET_NAME ?? "",
        region:process.env.S3_REGION ?? ""
    }
    
    
}

export default envConfig