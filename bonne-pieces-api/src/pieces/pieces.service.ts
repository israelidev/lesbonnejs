import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PiecesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.piece.findMany();
  }

  findOne(id: number) {
    return this.prisma.piece.findUnique({
      where: { id }
    });
  }

  create(data: any) {
    return this.prisma.piece.create({ data });
  }

  update(id: number, data: any) {
    return this.prisma.piece.update({
      where: { id },
      data
    });
  }

  remove(id: number) {
    return this.prisma.piece.delete({
      where: { id }
    });
  }
}