import { Injectable } from '@nestjs/common';
import { InitService } from '../init-service/init-service.interface';

@Injectable()
export class DevelopmentService implements InitService {

    initApp() : string {
        return 'This is development service';
    }
}
