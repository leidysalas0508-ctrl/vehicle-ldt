import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DriversService {
  constructor(private readonly prisma: PrismaService) {}

  async create(fullName: string, license: string, phone: string) {
    return this.prisma.driver.create({
      data: {
        fullName,
        license,
        phone,
      },
    });
  }

  async findAll() {
    return this.prisma.driver.findMany({
      orderBy: {
        id: 'asc',
      },
      include: {
        vehicles: true,
      },
    });
  }

  async findOneWithVehicles(id: number) {
    const driver = await this.prisma.driver.findUnique({
      where: { id },
      include: {
        vehicles: true,
      },
    });

    if (!driver) {
      throw new NotFoundException(`Driver ${id} no existe`);
    }

    return driver;
  }
}

