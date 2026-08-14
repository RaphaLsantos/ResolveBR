import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { RolesGuard } from '../shared/guards/roles.guard';
import { OccurrencesController } from './occurrences.controller';
import { OccurrencesRepository } from './occurrences.repository';
import { OccurrencesService } from './occurrences.service';
import { CompanyDispatcherService } from './services/company-dispatcher.service';
import { OccurrenceProtocolService } from './services/occurrence-protocol.service';
import { OccurrenceStatusService } from './services/occurrence-status.service';
import { HistoryModule } from './history/history.module';

@Module({
  imports: [PrismaModule, HistoryModule],
  controllers: [OccurrencesController],
  providers: [
    OccurrencesService,
    OccurrencesRepository,
    CompanyDispatcherService,
    OccurrenceProtocolService,
    OccurrenceStatusService,
    RolesGuard,
  ],
  exports: [OccurrencesService],
})
export class OccurrencesModule {}
