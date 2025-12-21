import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Injectable, Request } from "@nestjs/common";
import { Response } from "express";

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
    catch(exception : any , host : ArgumentsHost){
        
        const ctx = host.switchToHttp();
        const request = ctx.getRequest<Request>();
        const response = ctx.getResponse<Response>();

        console.count();
        // console.log(request.headers);
        // console.log(request.method);
        // console.log(request.body);
        // console.log(request.url);
        console.log('------');
        // console.log(exception.getStatus());
        console.log('------');
        // console.log(response);

        if(exception instanceof HttpException){
            response.status(exception.getStatus()).json(exception.getResponse())
        }
        else{

            response.status(400).json({message: 'This is entirely custom filter exception'});
        }
    }
}