// Service for handling authentication-related functionality
const authService = {
  // Check if the user is authenticated
  async checkAuth() {
    try {
      const response = await fetch("/api/moderator/login", {
        method: "GET",
        credentials: "include", // Important for cookies
      });

      // On récupère d'abord le texte de la réponse
      const textData = await response.text();
      console.log("Auth check response:", textData);

      // Si la réponse est vide, on retourne non authentifié
      if (!textData || textData.trim() === "") {
        console.error("Empty response from server");
        return { authenticated: false };
      }

      // On essaie de parser le JSON
      try {
        const data = JSON.parse(textData);

        // Si le status n'est pas OK mais qu'on a un JSON valide, on vérifie le statut d'authentification
        if (!response.ok) {
          console.log("Response not OK but parsed successfully:", data);
          return { authenticated: false };
        }

        return { authenticated: data.authenticated, user: data.user };
      } catch (e) {
        console.error("Invalid JSON response from server:", e);
        return { authenticated: false };
      }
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
