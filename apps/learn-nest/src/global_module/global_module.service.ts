import { Injectable } from '@nestjs/common';

@Injectable()
export class GlobalModuleService {
    greetUser():string{
        return 'Hi! This is a global module';
    }
}
