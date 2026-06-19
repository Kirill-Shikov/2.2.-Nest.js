import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import type { Book } from './interfaces/book.interface';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  create(@Body() createBookDto: CreateBookDto): Book {
    // Приводим DTO к формату, который ожидает сервис
    const bookData = {
      title: createBookDto.title,
      authors: createBookDto.authors,
      description: createBookDto.description || '',
      favorite: createBookDto.favorite ?? false,
      fileCover: createBookDto.fileCover ?? '',
      fileName: createBookDto.fileName ?? '',
      fileBook: createBookDto.fileBook ?? '',
    };
    return this.booksService.create(bookData);
  }

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Book {
    const book = this.booksService.findOne(Number(id));
    if (!book) {
      throw new NotFoundException('Книга не найдена');
    }
    return book;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto): Book {
    const updated = this.booksService.update(Number(id), updateBookDto);
    if (!updated) {
      throw new NotFoundException('Книга не найдена');
    }
    return updated;
  }

  @Delete(':id')
  remove(@Param('id') id: string): { message: string } {
    const deleted = this.booksService.remove(Number(id));
    if (!deleted) {
      throw new NotFoundException('Книга не найдена');
    }
    return { message: 'ok' };
  }
}
