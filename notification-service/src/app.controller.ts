import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {

  @MessagePattern({ cmd: 'send_notification' })
  sendNotification(data: any) {
    console.log('Notification sent:', data.message);
    return { status: 'sent' };
  }
}
