import mongoose, { Document, Schema } from "mongoose";
import { IUser, Role } from "./User";

export interface IMessage extends Document {
  sender: mongoose.Types.ObjectId | IUser;
  receiver: mongoose.Types.ObjectId | IUser;
  senderRole?: Role;
  receiverRole?: Role;
  text?: string;
  isRead: boolean;
}

const MessageSchema: Schema<IMessage> = new Schema(
  {
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    senderRole: {
      type: String,
      enum: Role,
      default: null,
    },
    receiverRole: {
      type: String,
      enum: Role,
      default: null,
    },
    text: {
      type: String,
      trim: true,
      default: null,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Message ||
  mongoose.model<IMessage>("Message", MessageSchema);
