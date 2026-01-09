import React, { useState, useRef, useCallback } from 'react';
import { StyleSheet, 
  Text, 
  View, 
  Image, 
  Dimensions,
  TouchableOpacity,
  FlatList
} from 'react-native';
import { COLORS } from '../constants.js';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BANNER_HEIGHT = 500;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w780';

const Banner = ({ movies, onMoviePress }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index || 0);
    }
  }, []);

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  if (!movies || movies.length === 0) return null;

  const renderBannerItem = ({ item }) => {
    const rating = item.vote_average?.toFixed(1) || 'N/A';
    const year = item.release_date?.split('-')[0] || '';

    return (
      <TouchableOpacity 
        style={styles.bannerSlide}
        activeOpacity={0.95}
        onPress={() => onMoviePress?.(item)}
      >
        {/* Background Image */}
        <Image
          source={{ uri: `${IMAGE_BASE_URL}${item.backdrop_path || item.poster_path}` }}
          style={styles.bannerImage}
          resizeMode="cover"
        />
        
        {/* Bottom Overlay */}
        <View style={styles.bottomOverlay} />
        
        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>
            {item.title}
          </Text>
          
          <View style={styles.metaRow}>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>⭐ {rating}</Text>
            </View>
            <Text style={styles.year}>{year}</Text>
          </View>
          
          <Text style={styles.overview} numberOfLines={2}>
            {item.overview}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={movies}
        renderItem={renderBannerItem}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        decelerationRate="normal"
        scrollEventThrottle={16}
      />
      
      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {movies.map((_, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              flatListRef.current?.scrollToIndex({ index, animated: true });
            }}
          >
            <View 
              style={[
                styles.dot,
                activeIndex === index && styles.dotActive
              ]} 
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: BANNER_HEIGHT,
  },
  bannerSlide: {
    width: SCREEN_WIDTH,
    height: BANNER_HEIGHT,
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: 'rgba(13, 13, 13, 0.8)',
  },
  content: {
    position: 'absolute',
    bottom: 50,
    left: 16,
    right: 16,
  },
  topLabel: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.white,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 12,
  },
  ratingBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  ratingText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  year: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  overview: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 12,
    lineHeight: 18,
  },
  pagination: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  dotActive: {
    backgroundColor: COLORS.primary,
    width: 24,
  },
});

export default Banner;

