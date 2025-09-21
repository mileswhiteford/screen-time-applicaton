import { Module,  } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ScreenMinutesModule } from './screen-minutes/screen-minutes.module'

@Module({
  imports: [ScreenMinutesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
