import { Injectable } from '@nestjs/common';
import { InitService } from '../init-service/init-service.interface';

@Injectable()
export class ProductionService implements InitService{
    initApp() : string{
        return 'Running in production mode';
    }
}
