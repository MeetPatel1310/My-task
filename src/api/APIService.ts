export default class APIService {
  async login(username: string, password: string) {
    // Mocked API
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === "admin" && password === "12345") {
          resolve({
            data: { token: "mock-jwt-token", user: { username: "admin" } },
          });
        } else {
          reject({ message: "Invalid credentials" });
        }
      }, 1000);
    });
  }
}
