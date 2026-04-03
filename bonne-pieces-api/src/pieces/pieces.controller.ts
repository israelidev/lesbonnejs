import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { PiecesService } from './pieces.service';

@Controller('pieces')
export class PiecesController {
  constructor(private piecesService: PiecesService) {}

  @Get()
  findAll() {
    return this.piecesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.piecesService.findOne(Number(id));
  }

  @Post()
  create(@Body() data: any) {
    return this.piecesService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: any) {
    return this.piecesService.update(Number(id), data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.piecesService.remove(Number(id));
  }
}