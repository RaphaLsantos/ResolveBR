import { Module } from '@nestjs/common';
import { CompaniesController } from './companies.controller';
import { CompaniesService } from './companies.service';
import { CompaniesRepository } from './companies.repository';
import { RolesGuard } from '../shared/guards/roles.guard';
@Module({ controllers: [CompaniesController], providers: [CompaniesService, CompaniesRepository, RolesGuard], exports: [CompaniesService] })
export class CompaniesModule {}