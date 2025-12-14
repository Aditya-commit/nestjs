import { Body, Controller, Get, Header, HttpCode, Param, Post, Query, Redirect, Req } from '@nestjs/common';
import { AppService } from './app.service';
import { ProfileDTO } from './dto/ProfileDTO';

// @Controller('home') // ALL THE ROUTER WILL START WITH /home
// @Controller({host : 'admin.testdomain.com'}) // THIS CONTROLLER WILL ACCEPT THE REQUEST ONLY WHEN USER MAKES REQUEST TO admin.testdomain.com/<endpoint>
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/profile')
  viewProfile(@Query() query : { name : string , email : string}):ProfileDTO{
    console.log(query.name , query.email);
    return this.appService.viewProfile();
  }

  @Get('/details')
  viewDetails(@Query('name') name : string , @Query('age') age : number) : string {
    return `Your details are - name=${name}\n age=${age}`;
  }

  @Get('/:userId')
  @Redirect('https://www.google.com' , 302) // GIVING STATUS CODE IS OPTIONAL
  getUserId(@Param() params : { userId : number}) : number{
    return params.userId;
  }

  @Post()
  @HttpCode(204) // THIS WILL OVERWRITE THE DEFAULT HTTP STATUS CODEF
  @Header('Cache-Control' , 'no-store')
  addUser(@Body() body : Body) : object {
    // FOR POST REQUEST THE RETURN STATUS CODE IS 201(DEFAULT)
    if(body){
      return body;
    }

    return { status : 404 };
  }
}