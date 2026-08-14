import { BadRequestException, Injectable } from '@nestjs/common';
import { OccurrenceStatus } from '../enums/occurrence-status.enum';

@Injectable()
export class OccurrenceStatusService {
  private readonly allowedTransitions: Record<OccurrenceStatus, OccurrenceStatus[]> = {
    [OccurrenceStatus.OPEN]: [OccurrenceStatus.ASSIGNED, OccurrenceStatus.CANCELLED],
    [OccurrenceStatus.ASSIGNED]: [OccurrenceStatus.IN_ANALYSIS, OccurrenceStatus.CANCELLED],
    [OccurrenceStatus.IN_ANALYSIS]: [OccurrenceStatus.IN_PROGRESS, OccurrenceStatus.CANCELLED],
    [OccurrenceStatus.IN_PROGRESS]: [OccurrenceStatus.RESOLVED, OccurrenceStatus.CANCELLED],
    [OccurrenceStatus.RESOLVED]: [],
    [OccurrenceStatus.CANCELLED]: [],
  };

  validateTransition(from: string, to: string): boolean {
    if (!from || !to) return false;

    const current = from as OccurrenceStatus;
    const next = to as OccurrenceStatus;

    if (!(current in this.allowedTransitions)) {
      return false;
    }

    return this.allowedTransitions[current].includes(next);
  }

  assertTransition(from: string, to: string) {
    if (!this.validateTransition(from, to)) {
      throw new BadRequestException(`Transição de status inválida: ${from} -> ${to}`);
    }
  }
}
