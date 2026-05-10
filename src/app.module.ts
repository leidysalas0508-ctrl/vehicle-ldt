import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VehicleModule } from './vehicle/vehicle.module';
import { PrismaModule } from './prisma/prisma.module';
import {ConfigModule} from '@nestjs/config'
import { DriversModule } from './drivers/drivers.module';

@Module({
  imports: [VehicleModule, PrismaModule, VehicleModule ,
    ConfigModule.forRoot({ 
      isGlobal: true, 
      envFilePath: '.env', 
    }),
    DriversModule,
  ],
  

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
