import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
  
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI as string),
    UserModule
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
