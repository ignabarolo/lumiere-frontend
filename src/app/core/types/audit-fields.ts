import { EntityState } from './entity-state';

export interface AuditFields {
  created: string | null;
  createdBy: string | null;
  modified: string | null;
  modifiedBy: string | null;
}

export interface AuditableEntity extends AuditFields {
  id: string;
  state: EntityState;
}
