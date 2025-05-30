// Service d'authentification
const authService = {
  async checkAuth() {
    const response = await fetch("/api/moderator/login", {
      method: "GET",
      credentials: "include",
    });

    const textData = await response.text();

    if (!textData || textData.trim() === "") {
      return { authenticated: false };
    }

    const data = JSON.parse(textData);

    if (!response.ok) {
      return { authenticated: false };
    }

    return { authenticated: data.authenticated, user: data.user };
  },
  async logout() {
    const response = await fetch("/api/moderator/logout", {
      method: "POST",
      credentials: "include",
    });

    if (!response.ok) {
      const textData = await response.text();
      if (textData) {
        const errorData = JSON.parse(textData);
        throw new Error(errorData.error || "Échec de la déconnexion");
      }
    }

    return true;
  },
};

export default authService;
