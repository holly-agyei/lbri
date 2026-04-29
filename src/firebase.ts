// Mock User Type
export interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
}

// Mock Auth State Listener
type AuthCallback = (user: MockUser | null) => void;
let authListener: AuthCallback | null = null;

export const onAuthStateChangedMock = (callback: AuthCallback) => {
  authListener = callback;
  const savedUser = localStorage.getItem('grantpilot_user');
  if (savedUser) {
    callback(JSON.parse(savedUser));
  } else {
    callback(null);
  }
  return () => { authListener = null; };
};

export const signIn = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const mockUser: MockUser = {
    uid: 'mock-user-123',
    email: 'demo@grantpilot.ai',
    displayName: 'Demo User',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo'
  };
  
  localStorage.setItem('grantpilot_user', JSON.stringify(mockUser));
  if (authListener) authListener(mockUser);
  return { user: mockUser };
};

export const logOut = async () => {
  localStorage.removeItem('grantpilot_user');
  if (authListener) authListener(null);
};
