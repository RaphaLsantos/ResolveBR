import { OccurrenceStatusService } from './occurrence-status.service';

describe('OccurrenceStatusService', () => {
  let service: OccurrenceStatusService;

  beforeEach(() => {
    service = new OccurrenceStatusService();
  });

  it('should allow valid transitions', () => {
    expect(service.validateTransition('OPEN', 'ASSIGNED')).toBe(true);
    expect(service.validateTransition('IN_ANALYSIS', 'IN_PROGRESS')).toBe(true);
    expect(service.validateTransition('IN_PROGRESS', 'RESOLVED')).toBe(true);
  });

  it('should reject invalid transitions', () => {
    expect(service.validateTransition('RESOLVED', 'OPEN')).toBe(false);
    expect(service.validateTransition('OPEN', 'IN_PROGRESS')).toBe(false);
  });

  it('should allow cancellation from active states', () => {
    expect(service.validateTransition('ASSIGNED', 'CANCELLED')).toBe(true);
    expect(service.validateTransition('IN_PROGRESS', 'CANCELLED')).toBe(true);
  });
});
