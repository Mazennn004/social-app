export enum SYSTEM_ROLES{
    ADMIN="admin",
    USER="user"
}

export enum GENDER{
    MALE="male",
    FEMALE="female"
}
export enum STATUS{
    ACTIVE="active",
    INACTIVE="inactive"
}
export enum PROVIDERS{
    google="google",
    system="system"
}
export const AllowedFileTypes={
    video:["mp4","mkv"],
    image:["png","jpg","gif","jpeg"],
    application:["pdf","docx","csv","doc"]
}
export enum CHANNELS {
    sms="sms",
    email="email"
}
export enum POST_VISIBILITY {
    everyone = "everyone",
    friends = "friends",
    onlyme = "onlyme"
}