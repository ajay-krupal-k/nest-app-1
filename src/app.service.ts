import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): object {
    return { message: 'API is running. Copyright (c) 2025 Sourashis' };
  }
}
