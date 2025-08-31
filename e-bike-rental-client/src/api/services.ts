import api from "./api";

export const createFullUser = async (userData: {
    fullName: string;
    email: string;
    phoneNumber: string;
    userAddress: string;
    profilePicture: string;
    password: string;
    role: string;
  }) => {
    console.log("Creating full user with data:", userData);
    try {
      const userRes = await api.createUser({
        fullName: userData.fullName,
        email: userData.email,
        phoneNumber: userData.phoneNumber,
        userAddress: userData.userAddress,
        profilePicture: userData.profilePicture,
      });
      console.log("User created successfully:", userRes.data);

      const userId = userRes.data.data.id;
      if (!userId) throw new Error("Failed to get user ID from user-service response");

      const accountRes = await api.createAccount({
        userId,
        email: userData.email,
        passwordPlaintext: userData.password,
        role: userData.role,
      });

      return { user: userRes.data, account: accountRes.data };
    } catch (error) {
      console.error("Error creating full user:", error);
      throw error;
    }
  }