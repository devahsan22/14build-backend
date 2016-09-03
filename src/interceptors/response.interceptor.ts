import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
    HttpException
  } from '@nestjs/common';
  import { Observable, throwError } from 'rxjs';
  import { map, catchError } from 'rxjs/operators';
  
  export interface Response<T> {
    data: T;
  }
  
  @Injectable()
  export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
    // Implement the 'intercept' method required by the NestInterceptor interface
    intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
      // Use 'pipe' to apply multiple operators to the observable returned by 'next.handle()'
      return next.handle().pipe(
        // Use the 'map' operator to transform the response value
        map((value: any) => {
          return {
            // Define a standard structure for a successful response
            Succeeded: true,
            TotalRecords: value?.totalRecords ? value.totalRecords : 0,
            totalPages: value?.totalRecords ? Math.ceil(value.totalRecords / value.pageSize) : 0,
            currentPage: value?.currentPage ? value?.currentPage : 0,
            HttpResponseCode: value?.status && typeof value.status === 'number' ? value.status : 201,
            message: value?.message ? value.message : 'Successful',
            data:
              (value?.totalRecords !== null &&
                value?.totalRecords !== undefined &&
                typeof value?.totalRecords === 'number') ||
              value?.data
                ? value.data
                : value?.message
                ? []
                : value
          };
        }),
  
        // Use the 'catchError' operator to handle errors and transform them into a standard response format
        catchError((err) => {
          console.log({ err });
          const errorMessage = {
            Succeeded: false,
            TotalRecords: 0,
            HttpResponseCode: err?.status
              ? err.status
              : err?.response?.statusCode
              ? err?.response?.statusCode
              : 500,
            message:
              typeof err?.response === 'string'
                ? err?.response
                : err?.response?.message || err?.message,
            data: null
          };
  
          // Use 'throwError' to throw a new HttpException with the standardized error response
          return throwError(
            () =>
              new HttpException(
                errorMessage,
                err?.statusCode
                  ? err.statusCode
                  : err?.response?.statusCode
                  ? err?.response?.statusCode
                  : 500
              )
          );
        })
      );
    }
  }
  