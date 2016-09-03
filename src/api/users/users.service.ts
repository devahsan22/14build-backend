import { PaginationService } from './../../core/pagination/pagination.service';
import { AcceptInvitationDTO } from './../../DTOs/users/acceptInvitationToken.dto';
import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MESSAGES } from '../../constants/errors/errors.constants';
import { CreateCategoryDto } from '../../DTOs/users/category.dto';
import { CreateProjectDto } from '../../DTOs/users/createProject.dto';
import { InvitedUserDTO } from '../../DTOs/users/invitedUser.dto';
import { RegisterUserDto } from '../../DTOs/users/registerUser.dto';
import { CreateRoleDto } from '../../DTOs/users/roles.dto';
import { UserProfileDto } from '../../DTOs/users/userProfile.dto';
import { Category } from '../../entities/category.entity';
import { InvitedUsers } from '../../entities/invitedUsers.entity';
import { Projects } from '../../entities/projects.entity';
import { Roles } from '../../entities/roles.entity';
import { UserGallery } from '../../entities/userGallery.entity';
import { UserProfile } from '../../entities/userProfile.entity';
import { User } from '../../entities/users.entity';
import { Brackets, DataSource, ILike, In, Repository } from 'typeorm';
import { EmailService } from '../email/email.service';
import { generateRandomString } from '../../utils/token.utils';
import { clerkClient } from '@clerk/clerk-sdk-node';
import {
  KycStatus,
  SubUserInvitaionStatus,
} from '../../constants/enums/users.enum';
import { BusinessTypeDto } from '../../DTOs/users/businessType.dto';
import { BusinessType } from '../../entities/businessType.entity';
import { PaginatedResponse } from '../../core/pagination/pagination.service';
import { DEFAULT_PAGINATION_SIZE } from '../../constants/global.constants';
import { MoveSelectedDto } from '../../DTOs/users/moveSelected.dto';
import { BulkEmailDto } from '../../DTOs/users/bulkEmail.dto';
import { UserNetwork } from '../../entities/userNetwork.entity';
import { CreateKYCDto } from 'src/DTOs/kyc/createKYC.dto';
import { KYC } from 'src/entities/kyc.entity';
import parseCSV from 'src/utils/csvParser.utils';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly dataSource: DataSource,
    private readonly emailService: EmailService,
    private readonly paginationService: PaginationService,
    @InjectRepository(UserProfile)
    private readonly userProfileRepository: Repository<UserProfile>,
    @InjectRepository(UserGallery)
    private readonly userGalleryRepository: Repository<UserGallery>,
    @InjectRepository(Projects)
    private readonly projectRepository: Repository<Projects>,
    @InjectRepository(Roles)
    private readonly roleRepository: Repository<Roles>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(InvitedUsers)
    private readonly invitedUsersRepository: Repository<InvitedUsers>,
    @InjectRepository(BusinessType)
    private readonly businessTypeRepository: Repository<BusinessType>,
    @InjectRepository(UserNetwork)
    private readonly userNetworkRepository: Repository<UserNetwork>,

    @InjectRepository(KYC)
    private readonly kycRepository: Repository<KYC>,
  ) {}

  async registerUser(registerUserDto: RegisterUserDto): Promise<User> {
    try {
      const existingUser = await this.userRepository.findOneBy({
        email: registerUserDto.email,
      });
      if (existingUser)
        throw new ConflictException(MESSAGES.USER_ALREADY_EXISTS);
      const user = this.userRepository.create(registerUserDto);
      const registeredUser = await this.userRepository.save(user);
      return registeredUser;
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to register user');
    }
  }

  async createUserProfile(
    user: any,
    userProfileDto: UserProfileDto,
  ): Promise<UserProfile> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      if (!userFound) {
        throw new ConflictException(MESSAGES.ERROR_NOT_AUTHENTICATED);
      }

      const {
        profile,
        name,
        email,
        businessType,
        location,
        description,
        year,
        employeeCount,
        specialities,
        userGallery,
      } = userProfileDto;

      // Create User Profile
      const userProfile = queryRunner.manager.create(UserProfile, {
        profile,
        name,
        email,
        businessType,
        location,
        Description: description,
        year,
        employeeCount,
        specialities,
        user: userFound,
      });
      const createdUserProfile = await queryRunner.manager.save(
        UserProfile,
        userProfile,
      );

      // Create User Gallery
      for (const gallery of userGallery) {
        const userGallery = queryRunner.manager.create('UserGallery', {
          imageUrl: gallery,
          userProfile: createdUserProfile,
        });
        await queryRunner.manager.save('UserGallery', userGallery);
      }

      // Update User's kycStatus to "verified"
      userFound.kycStatus = KycStatus.Verified; // Ensure "verified" matches your enum or constant
      await queryRunner.manager.save(User, userFound);

      // Commit transaction
      await queryRunner.commitTransaction();
      return createdUserProfile;
    } catch (error) {
      // Rollback transaction in case of error
      await queryRunner.rollbackTransaction();
      console.error('Error creating user profile:', error);
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to create user profile');
    } finally {
      // Release query runner
      await queryRunner.release();
    }
  }

  async updateUserProfile(
    user: any,
    userProfileDto: UserProfileDto,
  ): Promise<UserProfile> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const userFound = await this.findUserByClerkUserId(user.clerkUserId);
      if (!userFound) {
        throw new ConflictException(MESSAGES.ERROR_NOT_AUTHENTICATED);
      }

      const userProfile = await this.userProfileRepository.findOne({
        where: {
          user: userFound,
        },
      });
      if (!userProfile) {
        throw new NotFoundException(MESSAGES.USER_PROFILE_NOT_FOUND);
      }

      const {
        profile,
        name,
        email,
        businessType,
        location,
        description,
        year,
        employeeCount,
        specialities,
        userGallery,
      } = userProfileDto;

      // Update profile fields using Object.assign
      Object.assign(userProfile, {
        ...userProfileDto,
        profile,
        name,
        email,
        businessType,
        location,
        Description: description,
        year,
        employeeCount,
        specialities,
      });

      const updatedUserProfile = await queryRunner.manager.save(userProfile);

      // Handle user gallery
      if (userGallery && userGallery.length > 0) {
        // Remove existing galleries associated with this profile
        await queryRunner.manager.delete(this.userGalleryRepository.target, {
          userProfile: updatedUserProfile,
        });

        // Add new galleries
        for (const gallery of userGallery) {
          const newGallery = this.userGalleryRepository.create({
            imageUrl: gallery,
            userProfile: updatedUserProfile,
          });
          await queryRunner.manager.save(newGallery);
        }
      }

      await queryRunner.commitTransaction();
      return updatedUserProfile;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error('Error updating user profile:', error); // Log the error for debugging
      if (
        error instanceof ConflictException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update user profile');
    } finally {
      await queryRunner.release();
    }
  }

  async createProject(
    user: any,
    createProjectDto: CreateProjectDto,
  ): Promise<Projects> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const project = this.projectRepository.create({
        ...createProjectDto,
        createdBy: userFound,
      });

      return await this.projectRepository.save(project);
    } catch (error) {
      throw new InternalServerErrorException('Failed to create project');
    }
  }

  async createRole(user: any, createRoleDto: CreateRoleDto): Promise<Roles> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const role = this.roleRepository.create({
        ...createRoleDto,
        createdBy: userFound,
      });

      return await this.roleRepository.save(role);
    } catch (error) {
      throw new InternalServerErrorException('Failed to create role');
    }
  }

  async createCategory(
    user: any,
    createCategoryDto: CreateCategoryDto,
  ): Promise<Category> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const category = this.categoryRepository.create({
        ...createCategoryDto,
        createdBy: userFound,
      });

      return await this.categoryRepository.save(category);
    } catch (error) {
      throw new InternalServerErrorException('Failed to create category');
    }
  }

  async fetchRoles(user: any): Promise<Roles[]> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const roles = await this.roleRepository.find({
        where: {
          createdBy: { id: userFound.id },
        },
      });
      return roles;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch roles');
    }
  }

  async fetchProjects(user: any): Promise<Projects[]> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      return await this.projectRepository.find({
        where: {
          createdBy: { id: userFound.id },
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch projects');
    }
  }

  async fetchCategories(user: any): Promise<Category[]> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      return await this.categoryRepository.find({
        where: {
          createdBy: { id: userFound.id },
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch categories');
    }
  }

  async inviteUserWithEmail(
    user: any,
    invitedUserDto: InvitedUserDTO,
  ): Promise<InvitedUsers> {
    const queryRunner = this.dataSource.createQueryRunner();

    // Start a transaction
    await queryRunner.startTransaction();

    try {
      const { email, role, category, project, businessType } = invitedUserDto;
      const invitedBy = await this.findUserByClerkUserId(user.id);
      const invitationToken = generateRandomString(8);

      // Find category, which is mandatory
      const categoryFound = await this.categoryRepository.findOne({
        where: {
          id: category.id,
        },
      });

      if (!categoryFound) {
        throw new Error('Category not found');
      }

      // Find role, project, and businessType only if they are provided
      const roleFound = role
        ? await this.roleRepository.findOne({
            where: {
              id: role.id,
            },
          })
        : null;

      const projectFound = project
        ? await this.projectRepository.findOne({
            where: {
              id: project.id,
            },
          })
        : null;

      const businessTypeFound = businessType
        ? await this.businessTypeRepository.findOne({
            where: {
              id: businessType.id,
            },
          })
        : null;

      // Create the invited user object
      const invitedUser = this.invitedUsersRepository.create({
        email,
        role: roleFound || null,
        category: categoryFound,
        project: projectFound || null,
        businessType: businessTypeFound || null,
        invitationToken,
        invitedBy,
      });

      // Use the queryRunner to save the invited user in a transaction
      await queryRunner.manager.save(invitedUser);

      // Prepare template data for email, ensuring optional fields are handled
      const templateData: any = {
        user_email: email,
        user_category: categoryFound.name,
        accept_invitation_url: `http://localhost:3001/subUserInvitation/accept?token=${invitationToken}`,
      };

      if (roleFound) templateData.user_role = roleFound.role;
      if (projectFound) templateData.user_project = projectFound.name;
      if (businessTypeFound)
        templateData.user_business_type = businessTypeFound.businessName;

      // Send the invitation email
      const emailSent = await this.emailService.sendEmail({
        to: email,
        templateName: 'subUserInvitaion',
        templateData,
      });

      if (!emailSent) {
        // If email sending failed, roll back the transaction
        await queryRunner.rollbackTransaction();
        throw new Error(MESSAGES.COULD_NOT_INVITE_USER);
      }

      // Commit the transaction if both operations (save and email) succeeded
      await queryRunner.commitTransaction();

      return invitedUser;
    } catch (error) {
      // Rollback the transaction in case of an error
      await queryRunner.rollbackTransaction();
      console.error('Error inviting user:', error);
      throw new InternalServerErrorException('Failed to invite user');
    } finally {
      // Release the query runner to free up resources
      await queryRunner.release();
    }
  }

  async acceptSubUserinvitation(
    acceptInvitationDTO: AcceptInvitationDTO,
  ): Promise<User> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const { invitationToken, password } = acceptInvitationDTO;
      const invitedUser = await this.invitedUsersRepository.findOne({
        where: {
          invitationToken,
        },
      });
      if (!invitedUser) {
        throw new NotFoundException(MESSAGES.INVITATION_TOKEN_NOT_FOUND);
      }

      if (invitedUser.invitationStatus === SubUserInvitaionStatus.Accepted) {
        throw new ConflictException(MESSAGES.INVITATION_ALREADY_ACCEPTED);
      }

      const clerkCreatedUser = await clerkClient.users.createUser({
        emailAddress: [invitedUser.email],
        password,
      });

      const user = this.userRepository.create({
        email: invitedUser.email,
        clerkUserId: clerkCreatedUser.id,
      });

      await queryRunner.manager.save(user);

      await queryRunner.manager.update(
        InvitedUsers,
        { id: invitedUser.id },
        { invitationStatus: SubUserInvitaionStatus.Accepted, user },
      );

      await queryRunner.commitTransaction();
      return user;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error('Error accepting invitation:', error); // Log the error for debugging
      throw new InternalServerErrorException('Failed to accept invitation');
    }
  }

  async getAllSubUsers(req: any): Promise<PaginatedResponse<InvitedUsers>> {
    try {
      const { search, category, project, country, city, industry } = req.query;
      const userFound = await this.findUserByClerkUserId(req.user.id);

      // Start with basic filter for 'invitedBy'
      const whereConditions: any = {
        invitedBy: userFound.id,
      };
      // Add conditions for each optional filter field
      if (category) whereConditions.category = category;
      if (project) whereConditions.project = project;
      if (country) whereConditions.country = country;
      if (city) whereConditions.city = city;
      if (industry) whereConditions.industry = industry;

      // If 'search' is provided, we need to search by name
      if (search) whereConditions['name'] = ILike(`%${search}%`);

      // Use the PaginationService to paginate results
      const users = await this.paginationService.paginate(
        this.invitedUsersRepository,
        { where: whereConditions, relations: ['users'] },
        parseInt(req.query.pageNumber?.toString() || '1'),
        parseInt(
          req.query.pageSize?.toString() || DEFAULT_PAGINATION_SIZE.toString(),
        ),
      );
      return users;
    } catch (error) {
      console.error('Error fetching sub users:', error); // Log the error for debugging
      throw new InternalServerErrorException('Failed to fetch sub users');
    }
  }

  async createBusinessType(
    user: any,
    createBusinessTypeDto: BusinessTypeDto,
  ): Promise<BusinessType> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const businessType = this.businessTypeRepository.create({
        ...createBusinessTypeDto,
        createdBy: userFound,
      });

      return await this.businessTypeRepository.save(businessType);
    } catch (error) {
      console.error('Error creating business type:', error); // Log the error for debugging
      throw new InternalServerErrorException('Failed to create business type');
    }
  }

  async fetchBusinessType(user: any): Promise<BusinessType[]> {
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      return await this.businessTypeRepository.find({
        where: {
          createdBy: { id: userFound.id },
        },
      });
    } catch (error) {
      console.error('Error fetching business types:', error); // Log the error for debugging
      throw new InternalServerErrorException('Failed to fetch business types');
    }
  }

  async moveSelected(
    req: any,
    moveSelected: MoveSelectedDto,
  ): Promise<boolean> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { moveAll } = req.query;
      const { selectedUsers, category } = moveSelected;
      const userFound = await this.findUserByClerkUserId(req.user.id);

      let invitedUsers: any;

      // Check if moveAll is true, fetch all invited users for the current user
      if (moveAll === 'true') {
        invitedUsers = await this.invitedUsersRepository.find({
          where: {
            invitedBy: { id: userFound.id }, // Assuming you have a clerkUserId field
          },
        });
      } else {
        // Otherwise, only fetch the selected invited users
        invitedUsers = await this.invitedUsersRepository.find({
          where: {
            id: In(selectedUsers),
          },
        });
      }

      if (invitedUsers.length === 0) {
        throw new NotFoundException(
          'No invited users found with the given IDs or for the current user',
        );
      }

      const categoryEntity = await this.categoryRepository.findOneBy({
        id: category,
      });
      if (!categoryEntity) {
        throw new NotFoundException(`Category '${category}' not found`);
      }

      // Update the category for each invited user
      for (const invitedUser of invitedUsers) {
        await queryRunner.manager.update(
          InvitedUsers,
          { id: invitedUser.id },
          { category: categoryEntity },
        );
      }

      await queryRunner.commitTransaction();
      return true;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error('Error moving selected users:', error.message, error.stack);
      throw new InternalServerErrorException('Failed to move selected users');
    } finally {
      await queryRunner.release();
    }
  }

  async bulkEmail(req: any, bulkEmailDto: BulkEmailDto): Promise<boolean> {
    try {
      const { subject, message, selectedUsers } = bulkEmailDto;
      const { sendAll } = req.query; // Retrieve the sendAll query parameter
      const userFound = await this.findUserByClerkUserId(req.user.id);

      // Fetch all invited users for the current user
      const invitedUsers = await this.invitedUsersRepository.find({
        where: {
          invitedBy: { id: userFound.id },
        },
      });

      if (invitedUsers.length === 0) {
        throw new NotFoundException(MESSAGES.NO_INVITED_USERS_FOUND);
      }

      // Determine the recipients based on sendAll
      const recipients = sendAll
        ? invitedUsers // Send to all invited users if sendAll is true
        : invitedUsers.filter((user) => selectedUsers.includes(user.email)); // Send to selected users

      if (recipients.length === 0) {
        throw new NotFoundException(
          'No recipients found based on the provided selection',
        );
      }

      // Send email to each recipient
      for (const recipient of recipients) {
        await this.emailService.sendCustomerEmail({
          to: recipient.email,
          templateName: 'customerEmail',
          templateData: 'message', // Use the message passed in the DTO
          from: userFound.name,
        });
      }

      return true;
    } catch (error) {
      console.error('Error sending bulk email:', error.message, error.stack);
      throw new InternalServerErrorException('Failed to send bulk email');
    }
  }

  // async getAllUsers(req: any): Promise<User[]> {
  //   try {
  //     const { search, specialFilter, locationFilter } = req.query;
  //     // Find the requesting user by their Clerk user ID
  //     const userFound = await this.findUserByClerkUserId(req.user.id);
  //     if (!userFound) {
  //       throw new NotFoundException('User not found');
  //     }

  //     // Build a query using the query builder
  //     const query = this.userRepository
  //       .createQueryBuilder('users')
  //       .leftJoinAndSelect('user.userProfile', 'userProfile')
  //       .leftJoinAndSelect('userProfile.businessType', 'businessType')
  //       .where('user.id != :userId', { userId: userFound.id }); // Exclude the requesting user

  //     // Add search filter for name and specialities
  //     if (search) {
  //       query.andWhere(
  //         new Brackets((qb) => {
  //           qb.where('userProfile.name ILIKE :search', {
  //             search: `%${search}%`,
  //           }).orWhere('userProfile.specialities ILIKE :search', {
  //             search: `%${search}%`,
  //           });
  //         }),
  //       );
  //     }

  //     // Add exact match filter for specialFilter on specialities
  //     if (specialFilter) {
  //       query.andWhere('userProfile.specialities = :specialFilter', {
  //         specialFilter,
  //       });
  //     }

  //     // Use ILIKE for locationFilter
  //     if (locationFilter) {
  //       query.andWhere('userProfile.location ILIKE :locationFilter', {
  //         locationFilter: `%${locationFilter}%`,
  //       });
  //     }

  //     // Execute the query and return results
  //     const users = await query.getMany();

  //     return users;
  //   } catch (error) {
  //     console.error('Error fetching users:', error); // Log the error for debugging
  //     throw new InternalServerErrorException('Failed to fetch users');
  //   }
  // }
  async getAllUsers(req: any): Promise<User[]> {
    try {
      const { search, specialFilter, locationFilter } = req.query;

      // Find the requesting user by their Clerk user ID
      const userFound = await this.findUserByClerkUserId(req.user.id);
      if (!userFound) {
        throw new NotFoundException(MESSAGES.USER_NOT_FOUND);
      }

      // Build a query using the query builder
      const query = this.userRepository
        .createQueryBuilder('user') // Use 'user' as alias
        .leftJoinAndSelect('user.userProfile', 'userProfile')
        // .leftJoinAndSelect('userProfile.businessType', 'businessType')
        .where('user.id != :userId', { userId: userFound.id }); // Match alias

      // Add search filter for name and specialities
      if (search) {
        query.andWhere(
          new Brackets((qb) => {
            qb.where('userProfile.name ILIKE :search', {
              search: `%${search}%`,
            }).orWhere('userProfile.specialities ILIKE :search', {
              search: `%${search}%`,
            });
          }),
        );
      }

      // Add exact match filter for specialFilter on specialities
      if (specialFilter) {
        query.andWhere('userProfile.specialities = :specialFilter', {
          specialFilter,
        });
      }

      // Use ILIKE for locationFilter
      if (locationFilter) {
        query.andWhere('userProfile.location ILIKE :locationFilter', {
          locationFilter: `%${locationFilter}%`,
        });
      }

      // Execute the query and return results
      return await query.getMany();
    } catch (error) {
      console.error('Error fetching users:', error); // Log the error for debugging
      throw new InternalServerErrorException('Failed to fetch users');
    }
  }

  async getUserDetails(id: number): Promise<User> {
    try {
      // Fetch user details except the requesting user
      return await this.userRepository.findOne({
        where: { id }, // Exclude the requesting user's ID
        relations: [
          'userProfile',
          'userProfile.businessType', // Include the BusinessType relation
          'userProfile.userGallery', // Include the UserGallery relation
        ],
      });
    } catch (error) {
      console.error('Error fetching user:', error); // Log the error for debugging
      throw new InternalServerErrorException('Failed to fetch user');
    }
  }
  async createKyc(createKYCDto: CreateKYCDto, user: any): Promise<KYC> {
    // Check if the user exists
    const userFound = await this.findUserByClerkUserId(user.id);

    try {
      // Create a new KYC entity
      const kyc = this.kycRepository.create({
        ...createKYCDto,
        user: userFound, // Associate the user with the KYC entity
      });

      // Save the KYC entity
      const savedKyc = await this.kycRepository.save(kyc);

      return savedKyc;
    } catch (error) {
      console.error('Error creating KYC:', error);
      throw new InternalServerErrorException('Error creating KYC');
    }
  }

  async importUsers(user: any, file: any): Promise<{ success: boolean; imported: number; failed: number }> {
    const queryRunner = this.dataSource.createQueryRunner();
  
    // Start a transaction
    await queryRunner.startTransaction();
  
    try {
      const userFound = await this.findUserByClerkUserId(user.id);
      const buffer = file.buffer;
  
      // Validate CSV Headers
      const expectedHeaders = ['name', 'email', 'role'];
      const rawCsv = await parseCSV(buffer);
  
      if (rawCsv.length === 0) {
        throw new Error(MESSAGES.EMPTY_CSV_FILE);
      }
  
      const csvHeaders = Object.keys(rawCsv[0]);
      const missingHeaders = expectedHeaders.filter(
        (header) => !csvHeaders.includes(header),
      );
  
      if (missingHeaders.length > 0) {
        throw new Error(`${MESSAGES.INVALID_CSV_FILE}. Missing headers: ${missingHeaders.join(', ')}`);
      }
  
      // Cache roles in memory to avoid repeated database queries
      const roleCache = new Map<string, any>();
      const allRoles = await this.roleRepository.find();
      allRoles.forEach((role) => roleCache.set(role.role, role));
  
      let imported = 0;
      let failed = 0;
  
      for (const row of rawCsv) {
        try {
          const invitationToken = generateRandomString(8);
  
          let role = roleCache.get(row.role);
          if (!role) {
            role = this.roleRepository.create({
              role: row.role,
              createdBy: userFound,
            });
  
            // Save the new role and update the cache
            role = await queryRunner.manager.save(role);
            roleCache.set(row.role, role);
          }
  
          const inviteUser = this.invitedUsersRepository.create({
            email: row.email,
            role,
            invitedBy: userFound,
            invitationToken,
          });
  
          await queryRunner.manager.save(inviteUser);
  
          // Prepare template data for email
          const templateData = {
            user_email: row.email,
            user_role: role.role,
            accept_invitation_url: `http://localhost:3001/subUserInvitation/accept?token=${invitationToken}`,
          };
  
          // Send the invitation email
          const emailSent = await this.emailService.sendEmail({
            to: row.email,
            templateName: 'subUserInvitation',
            templateData,
          });
  
          if (!emailSent) {
            throw new Error(`Failed to send email to ${row.email}`);
          }
  
          imported++;
        } catch (error) {
          console.error(`Error processing row: ${row.email}`, error.message);
          failed++;
          // Continue processing other rows without rolling back the entire batch
        }
      }
  
      // Commit the transaction for all rows
      await queryRunner.commitTransaction();
  
      return { success: true, imported, failed };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.error('Error importing users:', error.message);
      throw new Error(`Failed to import users: ${error.message}`);
    } finally {
      await queryRunner.release();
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
