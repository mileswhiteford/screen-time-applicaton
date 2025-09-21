import { Module, Global } from '@nestjs/common';
import { db } from '../db';

// @Global() means this module is available everywhere in your app
// Without @Global(), you'd have to import it in every module that needs it
@Global()
@Module({
  providers: [
    {
      provide: 'DATABASE', // The nickname/token
      useValue: db,        // The actual database connection we created
    },
  ],
  exports: ['DATABASE'], // Make the DATABASE available to other parts of the app
})
export class DatabaseModule {}