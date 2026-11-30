export const LOGIN_ERRORS = {
  usernameRequired: "Username is required",
  passwordRequired: "Password is required",
  invalidCredentials:
    "Username and password do not match any user in this service",
  lockedOut: "Sorry, this user has been locked out.",
  loginRequired: (path: string) =>
    `You can only access '${path}' when you are logged in.`,
} as const;

export const CHECKOUT_ERRORS = {
  firstNameRequired: "Error: First Name is required",
  lastNameRequired: "Error: Last Name is required",
  postalCodeRequired: "Error: Postal Code is required",
} as const;

export const PRODUCT_NOT_FOUND = "ITEM NOT FOUND";

export const ORDER_CONFIRMATION = "Thank you for your order!";
