import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Inject } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { ClientProxy } from '@nestjs/microservices';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService,
    @Inject("BOOK_SERVICE") private readonly clientService: ClientProxy
  ) {}

  @Post()
  async create(@Body() createBookDto: CreateBookDto) {
    const book = await this.booksService.create(createBookDto);
    this.clientService.emit("book_created", book)
    return book ;
  }

  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(+id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    const book = await this.booksService.update(+id, updateBookDto);
    this.clientService.emit("book_updated", book)
    return book ;
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const delId = await this.booksService.remove(+id);
        if (delId > 0) {
          this.clientService.emit("book_deleted", delId);
        }
    return delId;
  }
}
