import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/auth.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from 'src/user/entities/user.entity';
import * as bcrypt from "bcryptjs";
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>, 
  private readonly jwtService: JwtService) { }
  
  async login(user: LoginDto): Promise<{ accessToken: string} | null> {
    const res = await this.userModel.findOne({ email: user.email }).exec();
    
    if (res != null) {
      if (bcrypt.compareSync(user.password, res.password)) {
          const token = this.jwtService.sign({ user: res.password, sub: res._id });
          return { accessToken: token };
      } else {
          return null;
      }
  }
  return null;

  }

 
}
