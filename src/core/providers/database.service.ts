// Importing required modules and decorators from NestJS
import { Injectable, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmOptionsFactory, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { config } from 'dotenv'; // Importing dotenv for environment variables
import { DataSource, DataSourceOptions } from 'typeorm'; // Importing DataSource from TypeORM

config(); // Loading environment variables from dotenv

// Injectable service for configuring TypeORM options
@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  @Inject(ConfigService)
  private readonly config: ConfigService; // Injecting ConfigService for accessing configuration

  // Method to create TypeORM options
  public createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      applicationName:
        this.config.get<string>('NODE_ENV') === 'DEV' ? '14build-dev-Backend' : '14build-Backend', // Application name based on environment
      type: 'postgres',
      host: this.config.get<string>('PGHOST'),
      port: this.config.get<number>('PGPORT'),
      username: this.config.get<string>('PGUSER'),
      password: this.config.get<string>('PGPASSWORD'),
      database: this.config.get<string>('PGDATABASE'),
      // url: this.config.get<string>('DATABASE_PUBLIC_URL'),
      // url: "postgresql://postgres:AwgzAuVaMhuJgzwrmYugIDVjjiPMOuoL@roundhouse.proxy.rlwy.net:10156/railway", 
      autoLoadEntities: true,
      maxQueryExecutionTime: 1000,
      cache: false,
      logging: 'all',
      logger: 'advanced-console',
      entities: [__dirname + '/../../entities/*.entity.{ts,js}'], // Entity paths
      migrations: [__dirname + '/../../database/migrations/*.{ts,js}'], // Migration paths
      migrationsTableName: 'typeorm_migrations',
      synchronize: false, // Set to false to avoid auto synchronization in production!
      migrationsRun: false, // Prevents automatic migration runs
      ssl: false,
      // extra: {
      //   ssl: {
      //     rejectUnauthorized: false,
      //   },
      // },
    };
  }
}

// Configuration service for TypeORM DataSourceOptions
const configuration = new ConfigService();

// Logging the database name from configuration
console.log('database name', configuration.get<string>('PGDATABASE'));

// DataSourceOptions for TypeORM
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: configuration.get<string>('PGHOST'),
  port: configuration.get<number>('PGPORT'),
  username: configuration.get<string>('PGUSER'),
  password: configuration.get<string>('PGPASSWORD'),
  database: configuration.get<string>('PGDATABASE'),
  // url: configuration.get<string>('DATABASE_PUBLIC_URL'),
  // url: "postgresql://postgres:AwgzAuVaMhuJgzwrmYugIDVjjiPMOuoL@roundhouse.proxy.rlwy.net:10156/railway",
  cache: false,
  entities: ['dist/entities/*.entity.js'],
  migrations: ['dist/database/migrations/*.js'],
  migrationsTableName: 'typeorm_migrations',
  maxQueryExecutionTime: 300,
  ssl: false,
  // extra: {
  //   ssl: {
  //     rejectUnauthorized: false,
  //   },
  // },
};

// Creating a DataSource instance with provided options
const dataSource = new DataSource(dataSourceOptions);

// Exporting the created DataSource
export default dataSource;

// todo.. add sample usage of above
