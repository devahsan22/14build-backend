import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MESSAGES } from '../../constants/errors/errors.constants';
import { AddToNetworkDto } from '../../DTOs/networking/network.dto';
import { Category } from '../../entities/category.entity';
import { UserNetwork } from '../../entities/userNetwork.entity';
import { User } from '../../entities/users.entity';
import { Repository } from 'typeorm';

@Injectable()
export class NetworkingService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserNetwork)
    private readonly userNetworkRepository: Repository<UserNetwork>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async addToNetwork(
    user: any,
    addToNetworkDto: AddToNetworkDto,
  ): Promise<UserNetwork> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const initiatorId = userFound.id;
      const { receiverId, name, category } = addToNetworkDto;
      // Find the initiator user
      const initiator = await this.userRepository.findOneBy({
        id: initiatorId,
      });
      if (!initiator) {
        throw new NotFoundException(MESSAGES.INITIATOR_NOT_FOUND);
      }

      // Find the receiver user
      const receiver = await this.userRepository.findOneBy({ id: receiverId });
      if (!receiver) {
        throw new NotFoundException(MESSAGES.RECEIVER_NOT_FOUND);
      }

      // Prevent self-connection
      if (initiatorId === receiverId) {
        throw new BadRequestException(
         MESSAGES.ERROR_SELF_CONNECTION,
        );
      }


    // Find the category
    const categoryFound = await this.categoryRepository.findOneBy({ id: category.id });
    if (!categoryFound) {
      throw new NotFoundException(MESSAGES.CATEGORY_NOT_FOUND);
    }

      // Create the network connection
      const userNetwork = this.userNetworkRepository.create({
        initiator,
        receiver,
        name,
        category: categoryFound,
      });

      // Save the connection in the database
      return await this.userNetworkRepository.save(userNetwork);
    } catch (error) {
      console.error('Error adding user to network:', error);

      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error; // Re-throw custom exceptions
      }

      // Throw a generic internal server error for other unexpected issues
      throw new InternalServerErrorException('Failed to add user to network');
    }
  }

  async getAddedUsersToNetwork(user: any): Promise<User[]> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      if (!userFound) {
        throw new NotFoundException(MESSAGES.USER_NOT_FOUND);
      }

      // Query the UserNetwork table for all users added by the requester
      const userNetworks = await this.userNetworkRepository.find({
        where: { initiator: { id: userFound.id } },
        relations: ['receiver'], // Include receiver details
      });

      // Map the receivers from the results
      const addedUsers = userNetworks.map((network) => network.receiver);
      return addedUsers;
    } catch (error) {
      console.error('Error fetching added users to network:', error);
      throw new InternalServerErrorException(
        'Failed to fetch added users to network',
      );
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
