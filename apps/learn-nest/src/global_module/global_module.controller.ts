import { Controller, ForbiddenException, Get, HttpException, HttpStatus , ExceptionFilter, NotFoundException, Param, ParseIntPipe, ParseFloatPipe, Query } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { isInstance } from 'class-validator';

import { CustomValidationPipe } from '../custom-validation/custom-validation.pipe';
import { ValidationDTO } from '../dto/vaildation-pipe.dto';

import { GlobalModuleService } from './global_module.service';

@Controller('global-module')
export class GlobalModuleController {
    constructor(private readonly globalModuleService : GlobalModuleService){}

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
}