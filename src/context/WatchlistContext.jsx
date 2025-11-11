import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

const WatchlistContext = createContext();

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (!context) {
    throw new Error('useWatchlist must be used within WatchlistProvider');
  }
  return context;
};

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      console.log('Auth state changed:', user?.uid);
      setCurrentUser(user);
      
      if (user) {
        // Load watchlist when user logs in
        await loadWatchlist(user.uid);
      } else {
        setWatchlist([]);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Load watchlist from Firestore
  const loadWatchlist = async (userId) => {
    try {
      console.log('Loading watchlist for user:', userId);
      const docRef = doc(db, 'watchlists', userId);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        console.log('Watchlist loaded:', data.movies?.length || 0, 'movies');
        setWatchlist(data.movies || []);
      } else {
        console.log('No watchlist found, starting with empty');
        setWatchlist([]);
      }
    } catch (error) {
      console.error('Error loading watchlist:', error);
      setWatchlist([]);
    } finally {
      setLoading(false);
    }
  };

  // Save watchlist to Firestore
  const saveToFirestore = async (updatedWatchlist) => {
    if (!currentUser) {
      console.error('No user logged in, cannot save watchlist');
      return false;
    }

    try {
      console.log('Saving watchlist:', updatedWatchlist.length, 'movies');
      const docRef = doc(db, 'watchlists', currentUser.uid);
      await setDoc(docRef, { 
        movies: updatedWatchlist,
        updatedAt: new Date().toISOString(),
        userId: currentUser.uid
      });
      console.log('Watchlist saved successfully');
      return true;
    } catch (error) {
      console.error('Error saving watchlist:', error);
      return false;
    }
  };

  const addToWatchlist = async (movie) => {
    console.log('Adding to watchlist:', movie.title);
    
    const isAlreadyInWatchlist = watchlist.some(item => item.id === movie.id);
    
    if (isAlreadyInWatchlist) {
      console.log('Movie already in watchlist');
      return false;
    }

    const updatedWatchlist = [...watchlist, movie];
    setWatchlist(updatedWatchlist);
    
    const saved = await saveToFirestore(updatedWatchlist);
    
    if (saved) {
      console.log('Movie added to watchlist successfully');
      return true;
    }
    
    return false;
  };

  const removeFromWatchlist = async (movieId) => {
    console.log('Removing from watchlist:', movieId);
    
    const updatedWatchlist = watchlist.filter(item => item.id !== movieId);
    setWatchlist(updatedWatchlist);
    
    await saveToFirestore(updatedWatchlist);
    console.log('Movie removed from watchlist');
  };

  const isInWatchlist = (movieId) => {
    return watchlist.some(item => item.id === movieId);
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        loading
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};