import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MESSAGES } from 'src/constants/errors/errors.constants';
import { BulkSmsDto } from 'src/DTOs/sms/bulkSms.dto';
import { Sms } from 'src/entities/sms.entity';
import { User } from 'src/entities/users.entity';
import { In, Repository } from 'typeorm';
import { Twilio } from 'twilio';

@Injectable()
export class TwilioService {
  private readonly twilioClient: Twilio;

  constructor(
    @InjectRepository(Sms)
    private readonly smsRepository: Repository<Sms>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {
    const accountSid = process.env.TWILIO_ACCOUNT_SID; // Add these to your .env file
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    this.twilioClient = new Twilio(accountSid, authToken);
  }

  async sendBulkSms(sendBulkSms: BulkSmsDto, req: any): Promise<any> {
    try {
      // Find the logged-in user (sender)
      const userFound = await this.findUserByClerkUserId(req.user.id);
  
      const { userIds, message } = sendBulkSms;
  
      // Find all users based on the provided IDs
      const users = await this.userRepository.findBy({
        id: In(userIds),
      });
  
      if (!users.length) {
        throw new ConflictException(MESSAGES.ERROR_NO_USER_FOUND);
      }
  
      // Send SMS and save records concurrently
      const results = await Promise.all(
        users.map(async (user) => {
          try {
            // Send SMS through Twilio
            const result = await this.twilioClient.messages.create({
              body: message,
              from: process.env.TWILIO_PHONE_NUMBER,
              to: user.phoneNumber,
            });
  
            // Save SMS record if the message was sent successfully
            if (result.sid) {
              const sms = this.smsRepository.create({
                sms: message,
                sentBy: userFound,
                sentTo: user,
              });
              await this.smsRepository.save(sms);
              return { userId: user.id, status: 'success' };
            }
          } catch (error) {
            // Log the error for debugging and return failure for this user
            console.error(`Failed to send SMS to ${user.phoneNumber}: ${error.message}`);
            return { userId: user.id, status: 'failed', error: error.message };
          }
        }),
      );
  
      // Separate successes and failures
      const successful = results.filter((res) => res.status === 'success');
      const failed = results.filter((res) => res.status === 'failed');
  
      return {
        message: MESSAGES.SMS_SENT,
        total: results.length,
        successful: successful.length,
        failed: failed.map((f) => ({ userId: f.userId, error: f.error })),
      };
    } catch (error) {
      throw new InternalServerErrorException(`Error sending bulk SMS: ${error.message}`);
    }
  }
  

  // Utitlity function to find a user by clerkUserId
  private async findUserByClerkUserId(clerkUserId: string): Promise<User> {
    const userFound = await this.userRepository.findOne({
      where: {
        clerkUserId,
      },
    });
    if (!userFound) {
      throw new ConflictException(MESSAGES.ERROR_NOT_AUTHENTICATED);
    }
    return userFound;
  }
}
