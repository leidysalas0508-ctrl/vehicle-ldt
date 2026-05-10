import { Body,Controller, Get, Param,ParseIntPipe, Post,} from '@nestjs/common';

import { DriversService } from './drivers.service';

@Controller('drivers')
export class DriversController {
  constructor(private readonly service: DriversService) {}

  @Post()
  async create(
    @Body()
    body: {
      fullName: string;
      license: string;
      phone: string;
    },
  ) {
    return this.service.create(
      body.fullName,
      body.license,
      body.phone,
    );
  }

  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @Get(':id/vehicles')
  async findOneWithVehicles(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.service.findOneWithVehicles(id);
  }
}
