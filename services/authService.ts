import { User } from '../types';

const DB_KEY = 'math11_db_users';

interface DBUser extends User {
  password?: string;
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to get all users
const getUsers = (): DBUser[] => {
  const data = localStorage.getItem(DB_KEY);
  return data ? JSON.parse(data) : [];
};

// Register a new user
export const registerUser = async (user: User, password: string): Promise<{ success: boolean; message?: string }> => {
  await delay(800);
  const users = getUsers();
  
  if (users.find(u => u.email === user.email)) {
    return { success: false, message: 'userExists' }; // Key for translation
  }

  const newUser: DBUser = { ...user, password };
  users.push(newUser);
  localStorage.setItem(DB_KEY, JSON.stringify(users));
  
  return { success: true };
};

// Login user
export const loginUser = async (email: string, password: string): Promise<{ success: boolean; user?: User; message?: string }> => {
  await delay(800);
  const users = getUsers();
  const foundUser = users.find(u => u.email === email && u.password === password);

  if (!foundUser) {
    return { success: false, message: 'invalidCredentials' };
  }

  // Return user without password
  const { password: _, ...safeUser } = foundUser;
  return { success: true, user: safeUser };
};

// Check if user exists (for Forgot Password)
export const checkUserExists = async (email: string): Promise<boolean> => {
  await delay(500);
  const users = getUsers();
  return users.some(u => u.email === email);
};

// Reset Password
export const resetPassword = async (email: string, newPassword: string): Promise<boolean> => {
  await delay(800);
  const users = getUsers();
  const index = users.findIndex(u => u.email === email);
  
  if (index === -1) return false;
  
  users[index].password = newPassword;
  localStorage.setItem(DB_KEY, JSON.stringify(users));
  return true;
};
