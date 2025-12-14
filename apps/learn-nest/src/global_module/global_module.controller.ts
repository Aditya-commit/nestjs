import { Controller, Get } from '@nestjs/common';
import { GlobalModuleService } from './global_module.service';

@Controller('global-module')
export class GlobalModuleController {
    constructor(private readonly globalModuleService : GlobalModuleService){}

    @Get('/greet')
    greetUser():string{
        return this.globalModuleService.greetUser();
    }
}
