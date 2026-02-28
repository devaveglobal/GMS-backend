import { PaginatedData } from '../types/paginated-data.interface';

export interface PaginationParams {
  page: number;
  limit: number;
  total: number;
}

export function createPaginatedResponse<T>(
  data: T[],
  params: PaginationParams,
): PaginatedData<T> {
  const { page, limit, total } = params;
  const totalPages = Math.ceil(total / limit);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

export function calculateSkip(page: number, limit: number): number {
  return (page - 1) * limit;
}
