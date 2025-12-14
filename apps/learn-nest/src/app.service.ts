import { Injectable } from '@nestjs/common';
import { ProfileDTO } from './dto/ProfileDTO';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Aditya Sir!!';
  }

  viewProfile():ProfileDTO { 
    return { 'name' : 'Ishu' , dob : 23 , address : 'Saket Nagar , Sarjoini Nagar Lucknow' }
  }
}
