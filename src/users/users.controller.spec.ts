import { Test } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthService } from './auth.service';
import { User } from './entities/user.entity';
import { NotFoundException } from '@nestjs/common';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeUsersService: Partial<UsersService>;
  let fakeAuthService: Partial<AuthService>;
  let users:User[];

  beforeEach(async () => {
    users=[];
    fakeUsersService = {
        findOne:(id:number)=>{
            const user = users.find(user=>user.id === id) as User;
            return Promise.resolve(user)
        },
        find:(email:string)=>{
            const usersByEmail = users.filter((user)=>user.email===email) as User[];
            return Promise.resolve(usersByEmail)
        },
        // remove:(id:number)=>{return Promise.resolve(users.filter)},
        // update:()=>{}
    };

    fakeAuthService = {
        // signup: ()=>{},
        signIn: (email:string, password:string)=>{
            return Promise.resolve({id: 1, email, password} as User)
        },
    };

    const module = await Test.createTestingModule({
      controllers: [UsersController],
      providers:[
        {
            provide:UsersService,
            useValue:fakeUsersService
        },
        {
            provide:AuthService,
            useValue:fakeAuthService
        }
      ]
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAllUsers returns a list of users with the given email', async()=>{
    users.push({id:1,email:'test@example.com',password:'password'} as User);
    const usersByEmail = await controller.findAll('test@example.com');
    expect(usersByEmail).toHaveLength(1);
    expect(usersByEmail[0].email).toEqual('test@example.com');
  })

  it('findUser returns user with given user id', async ()=>{
    users.push({id:1,email:'test@example.com',password:'password'} as User);
    const user = await controller.findUser(1);
    expect(user).toBeDefined();
    expect(user.id).toEqual(1);
    expect(user.email).toEqual('test@example.com');
  })

  it('findUser throw error if user with given id is not found', async ()=>{
    await expect(controller.findUser(2)).rejects.toThrow(NotFoundException)
  })

  it('signIn updates session object and returns user', async ()=>{
    const session = {userId:-1}
    const user = await controller.signIn({email:'abc@gmail.com', password:'password'}, session as any)
    expect(user).toBeDefined();
    expect(session.userId).toEqual(1);
  })

});
