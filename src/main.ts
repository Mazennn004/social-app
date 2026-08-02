
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { envConfig } from "./config/index";
import { NotFoundException } from "./common";
import { globalErrorEHandler, resposneFormatter } from "./middlewares";
import * as routers from "./modules";
import { connectToDB } from "./db";
import "./db/index"
import { checkEmailService } from "./common/Clients";
import cor from "cors";
const app: Application = express();
const port = envConfig.app.port;


//global middlewares
app.use(cor());
app.use(express.json());
//server init
app.get(
  "/",
  resposneFormatter((req: Request, res: Response) => {
    return {
      status: "success",
      message: `welcome to ${envConfig.app.name} server`,
    };
  }),
);

//Database connection
connectToDB();
//email service availabilty
checkEmailService();
//routers
app.use("/api/auth",routers.authRouter)
app.use("/api/users",routers.userRouter)
app.use("/api/posts",routers.postController)
app.use("/api/comments",routers.commentController)

//Not Found Handler
app.use((req: Request, res: Response) => {
  throw new NotFoundException("invalid route", "NOT_FOUND", 404, {
    url: req.url,
    method: req.method,
  });
});

//Global Error Handler
app.use(globalErrorEHandler);

//server start listener

app.listen(port, (err) => {
  if (err) {
    console.error(err.message || `failed to start server`);
    return;
  }
  console.log(`server is running on port ${port}`);
});
function cors(): any {
  throw new Error("Function not implemented.");
}

