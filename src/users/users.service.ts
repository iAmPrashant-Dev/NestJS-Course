import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo:Repository<User>){}

  async create(createUserDto: CreateUserDto) {
    console.log('User Data', createUserDto);
    const user = this.repo.create(createUserDto);
    return await this.repo.save(user);
  }

  async find(email:string) {
    const user = await this.repo.find({where:{email}});
    return user;
  }

  async findOne(id: number) {
    if(!id) return null;
    const user = await this.repo.findOneBy({id})
    
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.repo.findOneBy({id});
    if(!user){
      throw new NotFoundException('User not Found')
    }
    Object.assign(user, updateUserDto);
    return await this.repo.save(user);
  }

  async remove(id: number) {
    const removedUser = await this.repo.findOneBy({id});
    if(!removedUser){
      throw new NotFoundException('User not Found')
    }

    return await this.repo.remove(removedUser);
  }
}
