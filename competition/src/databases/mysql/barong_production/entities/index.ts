import { Activities } from './Activities';
import { Apikeys } from './Apikeys';
import { ArInternalMetadata } from './ArInternalMetadata';
import { Comments } from './Comments';
import { DataStorages } from './DataStorages';
import { Documents } from './Documents';
import { Labels } from './Labels';
import { Levels } from './Levels';
import { Permissions } from './Permissions';
import { Phones } from './Phones';
import { Profiles } from './Profiles';
import { Restrictions } from './Restrictions';
import { SchemaMigrations } from './SchemaMigrations';
import { ServiceAccounts } from './ServiceAccounts';
import { Users } from './Users';

export const BarongEntities = [
  Users,
  ServiceAccounts,
  SchemaMigrations,
  Restrictions,
  Profiles,
  Phones,
  Permissions,
  Levels,
  Labels,
  Documents,
  DataStorages,
  Comments,
  ArInternalMetadata,
  Apikeys,
  Activities,
];
