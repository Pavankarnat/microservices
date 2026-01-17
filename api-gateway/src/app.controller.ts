import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE') private auth: ClientProxy,
    @Inject('USER_SERVICE') private user: ClientProxy,
    @Inject('NOTIFICATION_SERVICE') private notify: ClientProxy,
  ) {}

  @Post('login')
  async login(@Body() body: any) {
    const authRes = await this.auth
      .send({ cmd: 'validate_user' }, body)
      .toPromise();

    if (!authRes.success) {
      return { message: 'Invalid credentials' };
    }

    const user = await this.user
      .send({ cmd: 'get_user' }, authRes.userId)
      .toPromise();

    await this.notify
      .send({ cmd: 'send_notification' }, { message: 'User logged in' })
      .toPromise();

    return user;
  }
}
