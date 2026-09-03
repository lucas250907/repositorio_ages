import { Injectable } from '@nestjs/common';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServicesService {
  private services: Service[] = [];
  private nextId = 1;

  create(createServiceDto: CreateServiceDto) {
    const service: Service = {
      id: this.nextId++,
      createdAt: new Date(),
      ...createServiceDto,
    };
    this.services.push(service);
    return service;
  }

  findAll() {
    return this.services;
  }

  findOne(id: number) {
    return this.services.find((s) => s.id === id);
  }

  update(id: number, updateServiceDto: UpdateServiceDto) {
    const service = this.findOne(id);
    if (service) {
      Object.assign(service, updateServiceDto);
    }
    return service;
  }

  remove(id: number) {
    const index = this.services.findIndex((s) => s.id === id);
    if (index > -1) {
      this.services.splice(index, 1);
    }
    return { deleted: index > -1 };
  }
}
