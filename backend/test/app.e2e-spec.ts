import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Sprint 2 endpoints (e2e)', () => {
  let app: INestApplication;
  beforeAll(async () => { const module = await Test.createTestingModule({ imports: [AppModule] }).compile(); app = module.createNestApplication(); app.setGlobalPrefix('api'); app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })); await app.init(); });
  afterAll(() => app?.close());
  it('GET /api/users exige autenticação', () => request(app.getHttpServer()).get('/api/users').expect(401));
  it('GET /api/categories funciona publicamente', () => request(app.getHttpServer()).get('/api/categories').expect(200));
  it('GET /api/companies funciona publicamente', () => request(app.getHttpServer()).get('/api/companies').expect(200));
  it('POST /api/categories exige autenticação', () => request(app.getHttpServer()).post('/api/categories').send({ nome: 'Teste' }).expect(401));
});