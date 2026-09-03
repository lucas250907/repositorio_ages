import { PrismaModule } from './prisma/prisma.module';
import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    PrismaModule
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD
      useClass: RolesGuard,
      AppService,
    },
  ],
})
export class AppModule {}
