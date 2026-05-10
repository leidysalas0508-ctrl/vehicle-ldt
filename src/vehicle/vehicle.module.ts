import { Module } from '@nestjs/common';
import { VehicleController } from './vehicle.controller';
import { VehiclesService } from './vehicle.service';

@Module({
  controllers: [VehicleController],
  providers: [VehiclesService]
})
export class VehicleModule {}
