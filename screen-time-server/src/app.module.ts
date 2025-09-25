import { Module,  } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScreenMinutesModule } from './screen-minutes/screen-minutes.module'
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ScreenMinutesModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
