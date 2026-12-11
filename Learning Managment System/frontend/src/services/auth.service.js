import api from "./api.js";

const CURRENT_USER_KEY = "langolearning_current_user";

const authService = {
  register(userData) {
    const user = api.register(userData);

    localStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(user)
    );

    return user;
  },

  login(email, password) {
    const user = api.login(email, password);

    localStorage.setItem(
      CURRENT_USER_KEY,
      JSON.stringify(user)
    );

    return user;
  },

  logout() {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser() {
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  },
};

export default authService;