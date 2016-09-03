import { Body, Controller, Get, Post, Request } from '@nestjs/common';
import { NetworkingService } from './networking.service';
import { AddToNetworkDto } from '../../DTOs/networking/network.dto';
import { UserNetwork } from '../../entities/userNetwork.entity';
import { User } from '../../entities/users.entity';

@Controller('networking')
export class NetworkingController {
  constructor(private readonly networkingService: NetworkingService) {}

  @Post('addToNetwork')
  async addToNetwork(
    @Body() addToNetworkDto: AddToNetworkDto,
    @Request() req: any,
  ): Promise<UserNetwork> {
    const user = req.user;
    return await this.networkingService.addToNetwork(user, addToNetworkDto);
  }

  @Get('getAddedUsersToNetwork')
  async getAddedUsersToNetwork(@Request() req: any): Promise<User[]> {
    const user = req.user;
    return await this.networkingService.getAddedUsersToNetwork(user);
  }
}
