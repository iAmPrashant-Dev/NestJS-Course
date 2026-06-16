import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query, UseInterceptors, ClassSerializerInterceptor, Session, NotFoundException, BadRequestException, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Serialize } from '../interceptors/serialize.interceptor';
import { UserDto } from './dto/user.dto';
import { AuthService } from './auth.service';
import { User } from './entities/user.entity';
import { CurrentUser } from './decorators/current-user.decorator';
import { AuthGuard } from '../guards/auth.guard';

@Controller('auth')
@Serialize(UserDto)
export class UsersController {
  constructor(private readonly usersService: UsersService,
              private readonly authService: AuthService
  ) { }

  @Get('who')
  @UseGuards(AuthGuard)
  async whoAmI(@CurrentUser() user: User){
    return user;
  }

  @Post('signout')
  signout(@Session() session:any){
    session.userId = null;
  }

  @Post('signup')
  async signUp(@Body() body: CreateUserDto, @Session() session:any){
    const user = await this.authService.signUp(body.email,body.password);
    session.userId = user.id;
    return user;
  }

  @Post('signin')
  @HttpCode(HttpStatus.OK)
  async signIn(@Body() body: CreateUserDto, @Session() session:any){
    const user = await this.authService.signIn(body.email,body.password);
    session.userId = user.id;
    return user;
  }

  @Get('')
  findAll(@Query('email') email: string) {
    console.log(email)
    return this.usersService.find(email);
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Get(':id')
  async findUser(@Param('id', ParseIntPipe) id: number) {
    const user = await this.usersService.findOne(id);
    if(!user){
      throw new NotFoundException('User not Found')
    }
    return user;
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id'  , ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}
