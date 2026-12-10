export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  department: string;
  country: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserMock extends User {
  password: string;
}

export interface UserCredentials {
  email: string;
  password: string;
}
