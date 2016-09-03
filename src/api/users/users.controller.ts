import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { RegisterUserDto } from '../../DTOs/users/registerUser.dto';
import { User } from '../../entities/users.entity';
import { UserProfileDto } from '../../DTOs/users/userProfile.dto';
import { UserProfile } from '../../entities/userProfile.entity';
import { ClerkAuthGuard } from '../../guards/clerk-auth.guard';
import { CreateProjectDto } from '../../DTOs/users/createProject.dto';
import { Projects } from '../../entities/projects.entity';
import { Roles } from '../../entities/roles.entity';
import { CreateRoleDto } from '../../DTOs/users/roles.dto';
import { CreateCategoryDto } from '../../DTOs/users/category.dto';
import { Category } from '../../entities/category.entity';
import { InvitedUsers } from '../../entities/invitedUsers.entity';
import { InvitedUserDTO } from '../../DTOs/users/invitedUser.dto';
import { AcceptInvitationDTO } from '../../DTOs/users/acceptInvitationToken.dto';
import { BusinessType } from '../../entities/businessType.entity';
import { BusinessTypeDto } from '../../DTOs/users/businessType.dto';
import { PaginatedResponse } from '../../core/pagination/pagination.service';
import { MoveSelectedDto } from '../../DTOs/users/moveSelected.dto';
import { BulkEmailDto } from '../../DTOs/users/bulkEmail.dto';
import { KYC } from 'src/entities/kyc.entity';
import { CreateKYCDto } from 'src/DTOs/kyc/createKYC.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Post('register')
  async registerUser(@Body() registerUserDto: RegisterUserDto): Promise<User> {
    return await this.userService.registerUser(registerUserDto);
  }

  @Post('createUserProfile')
  @UseGuards(ClerkAuthGuard)
  async createUserProfile(
    @Body() userProfileDto: UserProfileDto,
    @Request() req: any,
  ): Promise<UserProfile> {
    const user = req.user;
    return await this.userService.createUserProfile(user, userProfileDto);
  }

  @Patch('updateUserProfile')
  @UseGuards(ClerkAuthGuard)
  async updateUserProfile(
    @Body() userProfileDto: UserProfileDto,
    @Request() req: any,
  ): Promise<UserProfile> {
    const user = req.user;
    return await this.userService.updateUserProfile(user, userProfileDto);
  }

  @Post('createProject')
  @UseGuards(ClerkAuthGuard)
  async createProject(
    @Body() createProjectDto: CreateProjectDto,
    @Request() req: any,
  ): Promise<Projects> {
    const user = req.user;
    return await this.userService.createProject(user, createProjectDto);
  }

  @Post('createRole')
  @UseGuards(ClerkAuthGuard)
  async createRole(
    @Body() createRoleDto: CreateRoleDto,
    @Request() req: any,
  ): Promise<Roles> {
    const user = req.user;
    return await this.userService.createRole(user, createRoleDto);
  }

  @Post('createCategory')
  @UseGuards(ClerkAuthGuard)
  async createCategory(
    @Body() createCategory: CreateCategoryDto,
    @Request() req: any,
  ): Promise<Category> {
    const user = req.user;
    return await this.userService.createCategory(user, createCategory);
  }

  @Get('fetchRoles')
  @UseGuards(ClerkAuthGuard)
  async fetchRoles(@Request() req: any): Promise<Roles[]> {
    const user = req.user;
    return await this.userService.fetchRoles(user);
  }

  @Get('fetchProjects')
  @UseGuards(ClerkAuthGuard)
  async fetchProjects(@Request() req: any): Promise<Projects[]> {
    const user = req.user;
    return await this.userService.fetchProjects(user);
  }

  @Get('fetchCategories')
  @UseGuards(ClerkAuthGuard)
  async fetchCategories(@Request() req: any): Promise<Category[]> {
    const user = req.user;
    return await this.userService.fetchCategories(user);
  }

  @Post('inviteSubUser')
  @UseGuards(ClerkAuthGuard)
  async inviteUserWithEmail(
    @Body() inviteSubUserDto: InvitedUserDTO,
    @Request() req: any,
  ): Promise<InvitedUsers> {
    const user = req.user;
    return await this.userService.inviteUserWithEmail(user, inviteSubUserDto);
  }

  @Post('acceptSubUserinvitation')
  async acceptSubUserinvitation(
    @Body() acceptInvitationDTO: AcceptInvitationDTO,
  ): Promise<User> {
    return await this.userService.acceptSubUserinvitation(acceptInvitationDTO);
  }

  @Get('getAllSubUsers')
  @UseGuards(ClerkAuthGuard)
  async getAllSubUsers(
    @Request() req: any,
  ): Promise<PaginatedResponse<InvitedUsers>> {
    return await this.userService.getAllSubUsers(req);
  }

  @Post('createBusinessType')
  @UseGuards(ClerkAuthGuard)
  async createBusinessType(
    @Request() req: any,
    @Body() createBusinessTypeDto: BusinessTypeDto,
  ): Promise<BusinessType> {
    const user = req.user;
    return await this.userService.createBusinessType(
      user,
      createBusinessTypeDto,
    );
  }

  @Get('fetchBusinessType')
  @UseGuards(ClerkAuthGuard)
  async fetchBusinessType(@Request() req: any): Promise<BusinessType[]> {
    const user = req.user;
    return await this.userService.fetchBusinessType(user);
  }

  @Post('moveSelected')
  @UseGuards(ClerkAuthGuard)
  async moveSelected(
    @Request() req: any,
    @Body() moveSelected: MoveSelectedDto,
  ): Promise<boolean> {
    return await this.userService.moveSelected(req, moveSelected);
  }

  @Post('bulkEmail')
  @UseGuards(ClerkAuthGuard)
  async bulkEmail(
    @Request() req: any,
    @Body() bulkEmail: BulkEmailDto,
  ): Promise<boolean> {
    return await this.userService.bulkEmail(req, bulkEmail);
  }

  @Get('getAllUsers')
  @UseGuards(ClerkAuthGuard)
  async getAllUsers(@Req() req: any): Promise<User[]> {
    return await this.userService.getAllUsers(req);
  }

  @Get('getUserDetails/:id')
  async getUserDetails(@Param('id', ParseIntPipe) id: number): Promise<User> {
    return await this.userService.getUserDetails(id);
  }

  @Post('createKyc')
  @UseGuards(ClerkAuthGuard)
  async createKyc(
    @Body() createKYCDto: CreateKYCDto,
    @Req() req: any,
  ): Promise<KYC> {
    const user = req.user;
    return await this.userService.createKyc(createKYCDto, user);
  }

  @Post('importUsers')
  @UseGuards(ClerkAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async importUsers(@UploadedFile() file: any, @Req() req: any): Promise<{ success: boolean; imported: number; failed: number }> {
    const user = req.user;
    return await this.userService.importUsers(user, file);
  }
}
