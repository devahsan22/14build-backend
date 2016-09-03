import { Injectable } from '@nestjs/common';
import { Repository, SelectQueryBuilder } from 'typeorm';

export interface PaginatedResponse<T> {
  Succeeded: boolean;
  TotalRecords: number;
  totalPages: number;
  currentPage: number;
  HttpResponseCode: number;
  message: string;
  data: T[];
}

@Injectable()
export class PaginationService {
  async paginate<T>(
    repositoryOrQueryBuilder: Repository<T> | SelectQueryBuilder<T>,
    findOptions: Record<string, any> = {},
    pageNumber: number = 1,
    pageSize: number = 10,
    message: string = 'Successful',
    httpResponseCode: number = 200
  ): Promise<PaginatedResponse<T>> {
    const limit = pageSize;
    const offset = (pageNumber - 1) * limit;

    let records: T[] = [];
    let totalRecords = 0;

    if (repositoryOrQueryBuilder instanceof Repository) {
      [records, totalRecords] = await repositoryOrQueryBuilder.findAndCount({
        ...findOptions,
        skip: offset,
        take: limit,
      });
    } else if (repositoryOrQueryBuilder instanceof SelectQueryBuilder) {
      const countQuery = repositoryOrQueryBuilder.clone();
      totalRecords = await countQuery.getCount();

      records = await repositoryOrQueryBuilder
        .skip(offset)
        .take(limit)
        .getMany();
    } else {
      throw new Error(
        'Invalid argument: paginate supports only Repository or SelectQueryBuilder.'
      );
    }

    return {
      Succeeded: true,
      TotalRecords: totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
      currentPage: pageNumber,
      HttpResponseCode: httpResponseCode,
      message: message,
      data: records,
    };
  }
}
