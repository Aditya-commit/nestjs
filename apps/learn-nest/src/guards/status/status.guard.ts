import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

type STATUS = 'active' | 'inactive';

@Injectable()
export class StatusGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    // GET DATA FROM DB ABOUT THE USER STATUS

    const status : STATUS = 'active';

    // @ts-ignore
    if(status === 'active'){
      return true;
    }

    return false;
  }
}
