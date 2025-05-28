// Service for handling authentication-related functionality
const authService = {
  // Check if the user is authenticated
  async checkAuth() {
    try {
      const response = await fetch("/api/moderator/login", {
        method: "GET",
        credentials: "include", // Important for cookies
      });

      if (!response.ok) {
        return { authenticated: false };
      }

      // Utiliser response.text() et essayer de parser ensuite
      const textData = await response.text();
      let data;

      try {
        data = JSON.parse(textData);
      } catch {
        console.error("Invalid JSON response from server");
        return { authenticated: false };
      }

      return { authenticated: true, user: data.user };
    } catch (error) {
      console.error("Error checking authentication:", error);
      return { authenticated: false };
    }
  },
  // Handle user logout
  async logout() {
    try {
      const response = await fetch("/api/moderator/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        // Essayer de récupérer les informations d'erreur
        try {
          const textData = await response.text();
          if (textData) {
            const errorData = JSON.parse(textData);
            throw new Error(errorData.error || "Logout failed");
          }
        } catch {
          // Si on ne peut pas parser l'erreur, on utilise un message générique
          throw new Error("Logout failed");
        }
      }

      return true;
    } catch (error) {
      console.error("Error during logout:", error);
      throw error;
    }
  },
};

export default authService;
