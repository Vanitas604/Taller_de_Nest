import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World';
  }

byeWorld() {
  console.log('Bye World');
  return 'Bye World';
}

}
