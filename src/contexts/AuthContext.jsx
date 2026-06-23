import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut as fbSignOut } from 'firebase/auth';
import { auth } from '../firebase';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing mock user session first
    const savedMockUser = localStorage.getItem('yenviet_mock_user');
    if (savedMockUser) {
      setUser(JSON.parse(savedMockUser));
      setLoading(false);
      return;
    }

    // Subscribe to Firebase Auth changes
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    }, (error) => {
      console.warn('Firebase onAuthStateChanged error, falling back to guest check:', error);
      setLoading(false);
    });
    
    return unsubscribe;
  }, []);

  const signIn = async (role = 'CEO') => {
    const isDemo = import.meta.env.VITE_FIREBASE_API_KEY === 'demo-api-key' || !import.meta.env.VITE_FIREBASE_API_KEY;
    
    let displayName = 'Sunext Executive (Demo)';
    let email = 'ceo@sunext.com.vn';
    let photoURL = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';

    if (role === 'CFO') {
      displayName = 'Sunext CFO (Demo)';
      email = 'cfo@sunext.com.vn';
      photoURL = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';
    } else if (role === 'Sales Director') {
      displayName = 'Sunext Sales Director (Demo)';
      email = 'sales@sunext.com.vn';
      photoURL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';
    }

    const mockUser = {
      uid: `mock-user-id-${role.toLowerCase().replace(/\s+/g, '-')}`,
      displayName,
      email,
      photoURL,
    };

    if (isDemo) {
      localStorage.setItem('yenviet_mock_user', JSON.stringify(mockUser));
      setUser(mockUser);
      toast.success('Successfully logged in with Demo Account!', { theme: 'dark' });
      return;
    }

    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success('Signed in with Google!', { theme: 'dark' });
    } catch (error) {
      console.warn('Firebase Auth failed, falling back to Mock Login:', error);
      localStorage.setItem('yenviet_mock_user', JSON.stringify(mockUser));
      setUser(mockUser);
      toast.info('Demo Login: Signed in with mock executive account.', { theme: 'dark' });
    }
  };

  const signOutUser = async () => {
    localStorage.removeItem('yenviet_mock_user');
    try {
      await fbSignOut(auth);
    } catch (e) {
      console.warn('Firebase signOut failed:', e);
    }
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut: signOutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
