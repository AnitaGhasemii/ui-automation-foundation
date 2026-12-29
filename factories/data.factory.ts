// شمارنده؛ تضمین می‌کند حتی اگر دو بار پشت سر هم صدا زده شود، آیدی تکراری نباشد
let counter = 0;

export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
}

const products = ['MacBook', 'iPhone', 'Samsung'];

export function createUserData(overrides: Partial<UserData> = {}): UserData {
  counter++;
  const id = `${Date.now()}-${counter}`;

  return {
    firstName: 'Test',
    lastName: `User${id}`,
    email: `testuser-${id}@example.com`,
    telephone: '09120000000',
    password: 'secret-123456',
    ...overrides,
  };
}

export function createProductData(): string {
  // هر بار یکی از محصولات رو به‌صورت تصادفی برمی‌گرداند
  const index = Math.floor(Math.random() * products.length);
  return products[index];
}

export interface AddressData {
  address: string;
  city: string;
  postcode: string;
  country: string;
}

export function createAddressData(overrides: Partial<AddressData> = {}): AddressData {
  counter++;
  const id = `${Date.now()}-${counter}`;

  return {
    address: `Street-${id}`,
    city: 'Tehran',
    postcode: '1234567890',
    country: 'Iran',
    ...overrides,
  };
}
