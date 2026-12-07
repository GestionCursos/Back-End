import { Module } from '@nestjs/common';
import { AuthModule as NestBetterAuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from 'src/lib/auth';

@Module({
  imports: [
    NestBetterAuthModule.forRoot({
      auth,
      isGlobal: true,
      disableGlobalAuthGuard: true,
    }),
  ],
})
export class AuthModule {}
