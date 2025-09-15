# Fashion Collection App

A React Native Expo application that showcases fashion collections with intuitive navigation, smooth animations, and bookmark functionality. The app features a multi-tab interface for browsing different types of collections including work, casual, formal, party, and leisure categories.

## 🚀 How to Run

### Live Demo (Expo Snack)
- **Web Version**: [http://localhost:8081](http://localhost:8081) (while dev server is running)
- **Create Your Own Snack**: Visit [snack.expo.dev](https://snack.expo.dev) and copy the project files

### Local Development
```bash
# Install dependencies
npm install

# Start the development server
npx expo start

# Run on web
npx expo start --web

# Run on iOS simulator
npx expo start --ios

# Run on Android
npx expo start --android
```

## 📱 Features Replicated from Video/Design

Based on the implementation, this app replicates:

1. **Multi-Tab Navigation System**
   - Top horizontal tabs (Collections, Outfits, Items)
   - Bottom tab bar with icons (Home, Browse, Saved)
   - Smooth tab switching with visual feedback

2. **Collection Grid Layout**
   - Custom 3-image grid layout per collection card
   - Left tall image + right stacked layout
   - Responsive card sizing based on screen dimensions

3. **Category Filtering**
   - Horizontal scrollable filter chips
   - 6 categories: Work, Casual, Formal, Party, Leisure, Add New
   - Active state indicators with color changes
   - Animated filter selection feedback

4. **Interactive Elements**
   - Bookmark functionality with heart/bookmark icons
   - Floating bookmark buttons on collection cards
   - Pressable animations throughout the interface

5. **Visual Design**
   - Clean, modern card-based interface
   - Consistent color scheme (#FFB366 primary, neutral grays)
   - Shadow effects and rounded corners
   - Responsive typography and spacing

## 🏗️ Component Structure & State Management

### Core Architecture
```
App.tsx                          # Main app with tab navigation
├── src/
    ├── screens/                 # Screen components
    │   ├── CollectionsScreen.tsx    # Main collections grid with filters
    │   ├── ItemsPreviewScreen.tsx   # Individual items view
    │   ├── OutfitCollectionsScreen.tsx # Complete outfit combinations
    │   ├── HomeScreen.tsx          # Home dashboard
    │   └── BookmarkedItemsScreen.tsx # User's saved items
    ├── components/              # Reusable UI components
    │   ├── CollectionCard.tsx      # Individual collection display
    │   ├── OutfitCard.tsx          # Outfit combination cards
    │   ├── ItemCard.tsx            # Single item cards
    │   ├── FilterChip.tsx          # Category filter buttons
    │   └── LoadingPlaceholder.tsx  # Loading state component
    ├── contexts/                # State management
    │   └── BookmarkContext.tsx     # Global bookmark state
    ├── constants/               # Design system
    │   └── theme.ts               # Colors, typography, spacing
    └── types/                   # TypeScript definitions
        └── index.ts               # Interface definitions
```

### State Management
- **React Context API** for global bookmark state
- **Local useState** for screen-specific state (active filters, UI interactions)
- **React Native Reanimated** shared values for smooth animations

### Key Components

#### CollectionCard (`src/components/CollectionCard.tsx`)
- Displays 3-image grid layout
- Handles bookmark toggle functionality
- Implements press animations and accessibility
- Responsive sizing based on screen dimensions

#### BookmarkContext (`src/contexts/BookmarkContext.tsx`)
- Manages global bookmark state across the app
- Provides `isBookmarked`, `toggleBookmark` functions
- Persists bookmark data in memory (can be extended to AsyncStorage)

#### Theme System (`src/constants/theme.ts`)
- Centralized design tokens for colors, typography, spacing
- Animation constants for consistent timing
- Accessibility constants for touch targets

## 🎯 Assumptions and Limitations

### Assumptions
1. **Mock Data**: Uses hardcoded mock collections with Unsplash images
2. **Single User**: No user authentication or profile management
3. **Memory Storage**: Bookmarks stored in memory, reset on app restart
4. **Network**: Assumes stable internet for image loading
5. **Platform**: Optimized primarily for mobile with web compatibility

### Current Limitations
1. **Data Persistence**: Bookmarks don't persist between sessions
2. **Search**: No search functionality implemented
3. **Infinite Scroll**: Fixed collection count, no pagination
4. **Image Optimization**: No image caching or optimization
5. **Offline Mode**: No offline support for images
6. **User Preferences**: No settings or customization options
7. **Real Data**: No backend integration or real e-commerce data

### Performance Considerations
- Uses `removeClippedSubviews` for FlatList optimization
- Implements proper key extraction for list rendering
- Lazy loading with `initialNumToRender` and `windowSize`
- Throttled scroll events for smooth performance

## ✨ Animations & Interactions Implemented

### 1. Entrance Animations
- **Staggered Card Entry**: Cards fade in with delay based on index
- **Slide Up**: Collection cards slide up from bottom on mount
- **Fade In**: Smooth opacity transitions for all screen elements

### 2. Touch Interactions
- **Press Scale**: Cards scale down (96%) when pressed
- **Spring Back**: Smooth spring animation on release
- **Filter Tap**: Brief opacity flash on filter chip selection
- **Bookmark Toggle**: Instant visual feedback on bookmark state change

### 3. Navigation Transitions
- **Tab Switching**: Smooth content switching between screens
- **Filter Selection**: Animated background and text color changes
- **Loading States**: Placeholder animations while content loads

### 4. Micro-Interactions
- **Button Feedback**: All touchable elements have press states
- **Hit Slop**: Extended touch areas for better accessibility
- **Visual States**: Clear active/inactive states for all interactive elements

### 5. Animation Libraries Used
- **React Native Reanimated 3**: For performant animations
- **Spring Physics**: Natural feeling interactions
- **Timing Functions**: Precise control over animation duration
- **Shared Values**: Efficient animation state management

## 🛠️ Technology Stack

- **React Native** 0.74.5
- **Expo SDK** ~51.0.0
- **TypeScript** for type safety
- **React Native Reanimated** 3.10.0 for animations
- **React Native Gesture Handler** 2.16.0 for touch handling
- **Expo Vector Icons** for consistent iconography

## 📦 Dependencies

### Core Dependencies
```json
{
  "expo": "~51.0.0",
  "react": "18.2.0",
  "react-native": "0.74.5",
  "react-native-web": "~0.19.12",
  "react-native-reanimated": "~3.10.0",
  "react-native-gesture-handler": "~2.16.0",
  "expo-status-bar": "~1.12.1",
  "@expo/vector-icons": "^14.0.2",
  "expo-haptics": "~13.0.1",
  "react-native-safe-area-context": "~4.10.1"
}
```

## 🔮 Future Enhancements

1. **Data Persistence**: AsyncStorage for bookmarks
2. **Backend Integration**: Real e-commerce API integration
3. **User Authentication**: Login/signup functionality
4. **Search & Filters**: Advanced search and filtering options
5. **Social Features**: Sharing, comments, likes
6. **Shopping Cart**: E-commerce functionality
7. **Push Notifications**: New collection alerts
8. **Offline Mode**: Image caching and offline support
9. **Performance**: Image optimization and lazy loading
10. **Accessibility**: Enhanced screen reader support

---

*Built with ❤️ using React Native and Expo*