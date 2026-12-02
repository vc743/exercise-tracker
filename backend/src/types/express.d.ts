import { HydratedDocument } from "mongoose";
import { IUser } from "../models/userModel";

declare global {
  namespace Express {
    interface Request {
      user?: Pick<HydratedDocument<IUser>, "_id">;
    }
  }
}

export {};
