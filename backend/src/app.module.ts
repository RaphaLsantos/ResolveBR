import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { OccurrencesModule } from './occurrences/occurrences.module';
import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { CategoriesModule } from './categories/categories.module';
import { CompaniesModule } from './companies/companies.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
<<<<<<< Updated upstream
    OccurrencesModule,
=======
    CategoriesModule,
    CompaniesModule,
>>>>>>> Stashed changes
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
