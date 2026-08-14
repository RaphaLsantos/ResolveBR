import { Module } from '@nestjs/common';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';
import { CategoriesRepository } from './categories.repository';
import { RolesGuard } from '../shared/guards/roles.guard';

@Module({ controllers: [CategoriesController], providers: [CategoriesService, CategoriesRepository, RolesGuard], exports: [CategoriesService] })
export class CategoriesModule {}