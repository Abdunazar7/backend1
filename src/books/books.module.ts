import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Book } from './entities/book.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    TypeOrmModule.forFeature([Book]),
        ClientsModule.register([
          {
            name: "BOOK_SERVICE",
            transport: Transport.RMQ,
            options: {
              urls: [
                "amqps://qgqgkacu:g6YBcofwzk096-x8MqFqzo7Ti_uqcxRa@cow.rmq2.cloudamqp.com/qgqgkacu",
              ],
              queue: "book_queue",
              queueOptions: {
                durable: false,
              },
            },
          },
        ]),
  ],
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}
