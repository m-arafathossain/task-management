export type LoginForm = {
  email: string;
  password: string;
};

export type SignupForm = {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  password: string;
  confirmPassword: string;
};

export type SignupFormErrors = Partial<Record<keyof SignupForm, string>>;
export type LoginFormErrors = Partial<Record<keyof LoginForm, string>>;

export type User = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  address: string;
  image: string;
  activationCode: string | null;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type ApiResponse<T> = {
  status: 'Success' | string;
  message: string;
  data: T;
};
