import { SetMetadata } from '@nestjs/common';

export const Origin = (...args: string[]) => SetMetadata('device' , 'mobile');



// --------------------------------------------------------------------------------
// A VERY BASIC DECORATOR BUT WE WILL NOT USE LIKE THIS IN NESTJS
// export const Origin = () => {
//     return (target : any , key : any , descriptor : any) => {
//         console.log(target);

//         console.log('------');
//         console.log(key);
//         console.log('------');

//         const originalFunc = descriptor.value;

//         console.log(originalFunc());
//     }
// }
