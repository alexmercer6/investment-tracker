export {};

declare global {
  interface CustomJwtSessionClaims {
    // Add your custom claims here
    email: string;
    fullName: string;
    firstName: string;
    lastName: string;
  }
}
