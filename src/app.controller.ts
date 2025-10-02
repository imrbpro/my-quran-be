import { Controller, Get } from "@nestjs/common";

@Controller('Book')
export class AppController {

  @Get('newBook')
  GetBooks():string{
    return 'new book';
  }
}