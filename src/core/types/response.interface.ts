export interface SuccessResponse<T = any> {
  success: boolean;
  data: T;
  meta?: any;
}

export interface ErrorResponse {
  success: false;
  error: string[];
  statusCode: number;
  
}
