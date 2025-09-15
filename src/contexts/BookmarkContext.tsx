import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Item } from '../types';

interface BookmarkContextType {
  bookmarkedItems: Item[];
  isBookmarked: (itemId: string) => boolean;
  toggleBookmark: (item: Item) => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};

interface BookmarkProviderProps {
  children: ReactNode;
}

export const BookmarkProvider: React.FC<BookmarkProviderProps> = ({ children }) => {
  const [bookmarkedItems, setBookmarkedItems] = useState<Item[]>([]);

  const isBookmarked = (itemId: string): boolean => {
    return bookmarkedItems.some(item => item.id === itemId);
  };

  const toggleBookmark = (item: Item) => {
    setBookmarkedItems(prevItems => {
      const isAlreadyBookmarked = prevItems.some(bookmarkedItem => bookmarkedItem.id === item.id);
      
      if (isAlreadyBookmarked) {
        // Remove from bookmarks
        return prevItems.filter(bookmarkedItem => bookmarkedItem.id !== item.id);
      } else {
        // Add to bookmarks
        return [...prevItems, item];
      }
    });
  };

  return (
    <BookmarkContext.Provider value={{ bookmarkedItems, isBookmarked, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
};