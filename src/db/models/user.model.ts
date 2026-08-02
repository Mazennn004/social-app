import mongoose ,{Schema} from "mongoose";
import { CHANNELS, IUser, PROVIDERS, SecurityService, STATUS ,SYSTEM_ROLES } from "../../common";
 

const securityService = new SecurityService();
const userSchema = new Schema<IUser>({
    name:{
        type:String,
        required:true,
        max:100,
        min:3,
        trim:true
    },
    username:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        min:2,
        max:30,
        lowercase:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:[SYSTEM_ROLES.ADMIN,SYSTEM_ROLES.USER],
        default:SYSTEM_ROLES.USER
    },
    provider:{
        type:String,
        enum:[PROVIDERS.system,PROVIDERS.google],
        default:PROVIDERS.system
    },
    status:{
        type:String,
        enum:[STATUS.ACTIVE,STATUS.INACTIVE],
        default:STATUS.ACTIVE
    },
    isEmailVerified:{
        type:Boolean,
        default:false
    },
    googleId:{
        type:String,
        unique:true,
        default:crypto.randomUUID()
    },
    phone:{
        type:String,
        required:true,
    },
    otps:{
        type:[
            {
                code:{type:String,required:true},
                createdAt:{type:Date,required:true},
                expiresAt:{type:Date,required:true},
                channel:{type:String,enum:[CHANNELS.email,CHANNELS.sms]}
            }
        ],
        default:[]
    },
    profilephoto:{
        type:String,
        default:"profile.jpg"
    },
    coverphoto:{
        type:String,
        default:"cover.jpg"
    },
    bio:{
        type:String,
        trim:true,
        
    },
    location:{
        type:String,
    },
    website:{
        type:String,
    },
    deviceToken:{
        type:String,
    }
   
    
},{
    timestamps:true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}

})


userSchema.pre("save",async function() {
    if(this.isModified("password")){
        this.password=await securityService.hash(this.password);

    }
    if(this.isModified("phone")){
        this.phone=securityService.encrypt(this.phone);

    }
})

userSchema.post(["find","findOne"],function(doc){
if(doc && doc.phone){
    if(Array.isArray(doc)){
    doc.forEach(user=>{user.phone=securityService.decrypt(user.phone)})
}
else{
    doc.phone=securityService.decrypt(doc.phone)
}
}
})

const User:mongoose.Model<IUser> =mongoose.models.User ||  mongoose.model("User",userSchema)
export default User