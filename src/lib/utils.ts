
export function getUserEmail(): string {
  if (typeof window === "undefined") return "";

  return localStorage.getItem("userEmail") || "";
}

export function saveUserEmail(email: string) {
  localStorage.setItem("userEmail", email);
}

export function logoutUser() {
  localStorage.removeItem("userEmail");
}
