import envConfig from "./env.config"


const emailConfig={
service:envConfig.SMTP.host,
auth:{
    user:envConfig.SMTP.auth.user,
    pass:envConfig.SMTP.auth.pass
}
}

export default emailConfig