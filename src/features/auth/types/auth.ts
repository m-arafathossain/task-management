import type { User } from './user';

export type LoginPayload = {
  user: User;
  token: string;
};
