// THIS CUSTOM VALIDATER IS ONLY FOR LEARNING PURPOSE

// IN REAL WORLD PROJECTS WE WILL ALWAYS USE THE ValidationPipe PROVIDED BY NESTJS OUT-OF-THE-BOX TO ENFORCE THE RULES DEFINED IN THE DTO(s)


import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

// IN REAL WORLD PROJECTS WE WON'T BE CREATING OUR OWN GENERIC VALIDATION CLASSES AS WE ARE ALREADY PROVIDED BY NEST JS (ValidationPipe())

@Injectable()
export class CustomValidationPipe implements PipeTransform {
  async transform(value: any, metadata: ArgumentMetadata) {
    
    // IN metadata - { metatype } IS ACTUALLY THE VALIDATION DTO OR THE TYPE THAT WE HAVE IN THE ROUTER HANDLER
    if(!metadata.metatype){
      // IF USER HAS NOT DEFINED ANY DTO Class then return the value for further processing to the router handler as it skips the validation since there is no validation
      return value;
    }

    const obj = plainToInstance(metadata.metatype , value) // CONVERTS THE PLAIN value OBJECT TO THE INSTANCE OF THE metaType (in our case ValidationDTO object) TO BE USED BY THE validate method

    const errors = await validate(obj , {stopAtFirstError : true , validationError : { target : false , value : false }});

    if(errors.length > 0){
      
      let errorArr : string[] = [];
      errors.map(error => errorArr.push(error.property))
      
      throw new BadRequestException(errorArr);
    }

    return value;
  }
}
