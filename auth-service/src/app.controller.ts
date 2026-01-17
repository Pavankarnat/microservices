import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {

  @MessagePattern({ cmd: 'validate_user' })
  validateUser(data: any) {
    if (data.email === 'admin@test.com' && data.password === '1234') {
      return { success: true, userId: 1 };
    }
    return { success: false };
  }
}
