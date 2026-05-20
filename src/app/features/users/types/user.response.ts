import { AuditableEntity } from '@core/types';

export interface UserResponse extends AuditableEntity {
  email: string;
  firstName: string;
  lastName: string;
}
