import {  IsBoolean,IsNotEmpty, IsOptional, IsString, IsNumber, Length, IsInt } from 'class-validator';  

export class CreateVehicleDto {     
    @IsString()     
    @IsNotEmpty()    
    brand: string;
    
    @IsString()     
    @IsOptional()    
    color: string; 

    @IsNumber()
    year: number

  @IsNotEmpty()
  model: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 6)

  plate: string;


  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsInt()
  driverId: number;
};

