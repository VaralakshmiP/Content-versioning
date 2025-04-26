import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

@Schema({collection: 'users'})
export class User {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true})
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: true, enum: ['admin', 'editor', 'freelancer']  })
    role: string;
}


export const UserSchema = SchemaFactory.createForClass(User);
export type UserDocument = HydratedDocument<User>;