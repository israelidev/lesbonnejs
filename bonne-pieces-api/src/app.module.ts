import { Module } from '@nestjs/common';
import { PiecesModule } from './pieces/pieces.module';

@Module({
  imports: [PiecesModule], // ✅ MUST be here
})
export class AppModule {}