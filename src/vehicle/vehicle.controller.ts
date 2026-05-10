import { Controller, Body, Post, Get, Param, ParseIntPipe, Patch, Delete, HttpCode } from '@nestjs/common';
import { VehiclesService } from './vehicle.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Controller('vehicle')
export class VehicleController {
    constructor(private readonly vehicleService: VehiclesService) { }

    @Post()
    async create(@Body() dto: CreateVehicleDto) {
        return this.vehicleService.create(dto);
    }

    @Get()
    async findAll() {
        return this.vehicleService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return this.vehicleService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateVehicleDto
    ) {
        return this.vehicleService.update(id, dto);
    }

    @Delete(':id')
    @HttpCode(204)
    async remove(@Param('id', ParseIntPipe) id: number) {
        this.vehicleService.remove(id);
    }
} 
