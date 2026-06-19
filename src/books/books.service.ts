import { Injectable } from '@nestjs/common';
import type { Book } from './interfaces/book.interface';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private currentId = 1;

  create(bookData: Omit<Book, 'id'>): Book {
    const newBook: Book = {
      id: this.currentId++,
      title: bookData.title,
      authors: bookData.authors,
      description: bookData.description || '',
      favorite: bookData.favorite || false,
      fileCover: bookData.fileCover || '',
      fileName: bookData.fileName || '',
      fileBook: bookData.fileBook || '',
    };
    this.books.push(newBook);
    return newBook;
  }

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book | null {
    return this.books.find((book) => book.id === id) || null;
  }

  update(id: number, updateData: Partial<Omit<Book, 'id'>>): Book | null {
    const book = this.findOne(id);
    if (book) {
      Object.assign(book, updateData);
      return book;
    }
    return null;
  }

  remove(id: number): boolean {
    const index = this.books.findIndex((book) => book.id === id);
    if (index !== -1) {
      this.books.splice(index, 1);
      return true;
    }
    return false;
  }
}
