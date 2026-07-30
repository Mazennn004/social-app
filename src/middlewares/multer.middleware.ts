import multer from "multer";
import { AllowedFileTypes, BadRequestException, IAuth } from "../common";
import fs from "fs";
import { Request } from "express";

const multerrLocal = (maxFields: number = 10) => {
  const storage = multer.diskStorage({
    filename: (req, file, cb) => {
      cb(null, `${Date.now()}-${file.originalname}`);
    },
  });
//   const fileFilter = (
//     req:Request,
//     file: Express.Multer.File,
//     cb: multer.FileFilterCallback
//   ) => {
//     const [fileType, extention] = file.mimetype.split("/");
//     const allowedExtentions: string[] | undefined = AllowedFileTypes[fileType];
//     if (!allowedExtentions) {
//       return cb(new BadRequestException("File type not supported"), false);
//     }
//     if (allowedExtentions.includes(extention)) {
//       return cb(null, true);
//     } else {
//       return cb(
//         new BadRequestException(
//           `File Type ${fileType}/${extention} is not allowed`,
//         ),
//         false,
//       );
//     }
//   };

  return multer({
    storage,
    limits: { fields: maxFields, fileSize: 6000000 },
  });
};

export default multerrLocal
