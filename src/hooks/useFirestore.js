import { useState, useEffect, useCallback } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { db } from '../firebase';

// Global memory cache to store retrieved firestore collections across page unmounts/mounts
const firestoreCache = {};

/**
 * Custom hook for real-time Firestore collection subscription.
 * Falls back to mock data when Firebase is unavailable (demo mode).
 * Uses in-memory caching to serve data instantly when switching tabs.
 */
export function useFirestoreCollection(collectionName, mockDataFn) {
  const isDemo = import.meta.env.VITE_FIREBASE_API_KEY === 'demo-api-key' || !import.meta.env.VITE_FIREBASE_API_KEY;

  const [data, setData] = useState(() => {
    // 1. Check in-memory cache first for instant load
    if (firestoreCache[collectionName]) {
      return firestoreCache[collectionName];
    }
    // 2. Fallback to mock data if in demo mode
    if (isDemo && mockDataFn) {
      return mockDataFn();
    }
    return [];
  });

  // If we already have cached data, don't show loading screen
  const [loading, setLoading] = useState(() => {
    if (firestoreCache[collectionName]) return false;
    return !isDemo;
  });
  
  const [error, setError] = useState(null);

  const loadMockData = useCallback(() => {
    if (mockDataFn) {
      const mockResult = mockDataFn();
      firestoreCache[collectionName] = mockResult;
      setData(mockResult);
      setLoading(false);
    }
  }, [mockDataFn, collectionName]);

  useEffect(() => {
    if (isDemo) return;

    let unsubscribe;
    try {
      const q = query(collection(db, collectionName));
      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          if (snapshot.empty && mockDataFn) {
            loadMockData();
          } else {
            const docs = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            }));
            firestoreCache[collectionName] = docs;
            setData(docs);
            setLoading(false);
          }
        },
        (err) => {
          console.error(`Firestore error on ${collectionName}:`, err.message);
          setError(err);
          loadMockData();
        }
      );
    } catch (err) {
      console.error('Firestore connection failed, using mock data');
      loadMockData();
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [collectionName, loadMockData, isDemo]);

  return { data, loading, error };
}

