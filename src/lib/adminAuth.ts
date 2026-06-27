export const adminAuthCookieName = "taxwise_admin_auth";
export const adminAuthCookieValue = "authenticated";

export const adminCredentials = {
  email: "admin@gmail.com",
  password: "admin123",
};

export function isValidAdminLogin(email: unknown, password: unknown) {
  return email === adminCredentials.email && password === adminCredentials.password;
}
