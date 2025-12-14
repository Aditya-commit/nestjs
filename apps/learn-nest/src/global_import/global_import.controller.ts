import { Controller, Get } from '@nestjs/common';
import { GlobalModuleService } from '../global_module/global_module.service';

@Controller('global-import')
export class GlobalImportController {
    constructor(private readonly globalModuleService : GlobalModuleService) {}

    @Get('/greet')
    greetUser():string{
        return this.globalModuleService.greetUser();
    }
}
