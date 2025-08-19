import { type StatusEnum } from '@/enum/status.enum';
import { type HttpStatusCode } from 'axios';

export interface CommonSuccessResponse {
  status: StatusEnum;
  statusCode: HttpStatusCode;
  message: string;
}

//AUTH interfaces
export interface Profile {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  timezone: string;
}
