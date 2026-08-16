export interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  limit: number;
}

export class ApiResponse {
  static success<T>(data: T, message = 'Success') {
    return {
      success: true,
      message,
      data
    };
  }

  static paginated<T>(
    items: T[],
    totalItems: number,
    page: number,
    limit: number,
    message = 'Data retrieved successfully'
  ) {
    const totalPages = Math.ceil(totalItems / limit) || 1;
    return {
      success: true,
      message,
      data: {
        items,
        pagination: {
          totalItems,
          currentPage: page,
          totalPages,
          limit
        }
      }
    };
  }
}