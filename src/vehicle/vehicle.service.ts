import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { Vehicle } from './entities/vehicle.entity';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {} /*Esto inyect a Prisma dentro del servicio. */

  async create(dto: CreateVehicleDto) {
    return this.prisma.vehicle.create({
      data: {
        brand: dto.brand,
        model: dto.model,
        plate: dto.plate,
        color: dto.color,
        year: dto.year,
        isActive: dto.isActive ?? true,

        driver: {
          connect:{
            id: dto.driverId,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.vehicle.findMany({
      orderBy: {
        id: 'asc',
      },
    });
  }

  async findOne(id: number) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
    });

    if (!vehicle) {
      throw new NotFoundException(`Vehicle ${id} no existe`);
    }

    return vehicle;
  }

  async update(id: number, dto: UpdateVehicleDto) {
    await this.findOne(id); // asegura 404 si no existe

    return this.prisma.vehicle.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.vehicle.delete({
      where: { id },
    });
  }
}