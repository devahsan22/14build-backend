import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { TwilioService } from './twilio.service';
import { ClerkAuthGuard } from 'src/guards/clerk-auth.guard';
import { BulkSmsDto } from 'src/DTOs/sms/bulkSms.dto';

@Controller('twillio')
export class TwilioController {
  constructor(private readonly twillioService: TwilioService) {}

  @Post('sendBulkSms')
  @UseGuards(ClerkAuthGuard)
  async sendBulkSms(
    @Body() sendBulkSms: BulkSmsDto,
    @Req() req: any,
  ): Promise<any> {
    return this.twillioService.sendBulkSms(sendBulkSms, req);
  }
}
