import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';
import { Product } from './product/entities/product.entity';
import { BooksModule } from './books/books.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: "localhost",
      port: 3306,
      username: "root",
      password: "1234",
      database: "micro",
      entities: [Product],
      synchronize: true,
      autoLoadEntities: true,
      logging: false,
    }),
    ProductModule,
    BooksModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
