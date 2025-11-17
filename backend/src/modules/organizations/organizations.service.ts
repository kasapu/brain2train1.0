import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from './entities/organization.entity';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private organizationRepository: Repository<Organization>,
  ) {}

  async create(createDto: CreateOrganizationDto) {
    const existing = await this.organizationRepository.findOne({
      where: { name: createDto.name },
    });

    if (existing) {
      throw new ConflictException('Organization with this name already exists');
    }

    const organization = this.organizationRepository.create(createDto);
    return this.organizationRepository.save(organization);
  }

  async findAll() {
    return this.organizationRepository.find({
      relations: ['users', 'projects'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const organization = await this.organizationRepository.findOne({
      where: { id },
      relations: ['users', 'projects'],
    });

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    return organization;
  }

  async update(id: string, updateData: Partial<Organization>) {
    const organization = await this.findOne(id);
    Object.assign(organization, updateData);
    return this.organizationRepository.save(organization);
  }

  async remove(id: string) {
    const organization = await this.findOne(id);
    await this.organizationRepository.softDelete(id);
    return { message: 'Organization deleted successfully' };
  }
}
