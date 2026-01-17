import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {

  @MessagePattern({ cmd: 'get_user' })
  getUser(id: number) {
    return { id, name: 'Pavan', email: 'admin@test.com' };
  }
}
