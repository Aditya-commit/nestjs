import { Controller, ForbiddenException, Get, HttpException, HttpStatus , ExceptionFilter, NotFoundException, Param, ParseIntPipe, ParseFloatPipe, Query, ValidationPipe, Post, HttpCode, Body, UseGuards, Ip, Req, Inject } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { isInstance } from 'class-validator';
import { Request } from 'express';

import { CustomValidationPipe } from '../custom-validation/custom-validation.pipe';
import { ValidationDTO } from '../dto/vaildation-pipe.dto';

import { GlobalModuleService } from './global_module.service';
import { verifyOtpDTO } from '../dto/otp-verify.dto';

import { AuthGuard } from '../guards/auth/auth.guard';
import { StatusGuard } from '../guards/status/status.guard';
import { Origin } from '../decorator/origin/origin.decorator';
import type { InitService } from '../init-service/init-service.interface';

@Controller('global-module')
@UseGuards(AuthGuard , StatusGuard)
export class GlobalModuleController {
    constructor(private readonly globalModuleService : GlobalModuleService , @Inject('InitService') private readonly initService : InitService){}

    @Get('/greet')
    greetUser():string{
        return this.globalModuleService.greetUser();
    }

    @Get('/error')
    async showError(){
        // throw new HttpException('Protected Data 🛡️' , HttpStatus.FORBIDDEN);
        try{

            const result = await fetch('http://www.whatisnext.com')
            if(result.ok){
                return { 'name' : 'aditya' }
            }
            else{
                console.log('inside error');
                throw new NotFoundException();
            }
        }
        catch(error){
            if(error instanceof HttpException){
                throw error;
            }
            else{
                throw new HttpException('Internal Server Error' , HttpStatus.INTERNAL_SERVER_ERROR);
            }
        }
    }

    @Get('/pipes/:id')
    async learnPipes(@Param('id' , ParseFloatPipe) id : number) : Promise<number> {
        console.log(typeof(id));
        return id;
    }

    @Get('/pipe-dto')
    async learnDto(@Query(new CustomValidationPipe()) query : ValidationDTO){
        return 'Everything worked well';
    }


    @Get('/builtin-validation')
    async builtInValidation(@Query(ValidationPipe) userDetails : ValidationDTO){
        return 'this is the built in validation pipe';
    }

    @Post('/verify-otp')
    async verifyOtp(@Body(ValidationPipe) otpDetails : verifyOtpDTO){
        
        const otp = parseInt(otpDetails.otp)
        console.log(otp);
        console.log(typeof(otp))
        
        return 'Otp verified successfully';
    }

    @Get('/decorator')
    @Origin()
    decorator(@Ip() ip : number , @Req() req) : number{
        console.log(ip);
        console.log('I am decorator');
        console.log(req);
        return 23;
    }

    @Get('/app')
    initApp() : string {
        return this.initService.initApp();
    }
}