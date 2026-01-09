import React, { useRef, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import MovieCard from './MovieCard';
import { COLORS, CARD_WIDTH, CARD_HEIGHT, SCREEN_WIDTH } from '../constants.js';

const MovieSection = ({ section, onMoviePress }) => {
  const listRef = useRef(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const itemsToScroll = 2; // Slower scrolling - 2 items at a time

  const handleScrollRight = () => {
    const nextIndex = Math.min(
      scrollIndex + itemsToScroll,
      section.details.length - 1
    );
    
    listRef.current?.scrollToIndex({
      index: nextIndex,
      animated: true,
    });
    
    setScrollIndex(nextIndex);
  };

  const handleScrollLeft = () => {
    const prevIndex = Math.max(scrollIndex - itemsToScroll, 0);
    
    listRef.current?.scrollToIndex({
      index: prevIndex,
      animated: true,
    });
    
    setScrollIndex(prevIndex);
  };

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{section.title}</Text>
        <View style={styles.arrowContainer}>
          <TouchableOpacity 
            style={[styles.arrowButton, scrollIndex === 0 && styles.arrowDisabled]} 
            onPress={handleScrollLeft}
            disabled={scrollIndex === 0}
          >
            <Text style={[styles.arrowText, scrollIndex === 0 && styles.arrowTextDisabled]}>
              ‹
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.arrowButton} 
            onPress={handleScrollRight}
          >
            <Text style={styles.arrowText}>›</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.horizontalListContainer}>
        <FlatList
          ref={listRef}
          data={section.details}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <MovieCard movie={item} onPress={onMoviePress} />
            </View>
          )}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalListContent}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
  },
  arrowContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  arrowText: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '300',
    marginTop: -2,
  },
  arrowTextDisabled: {
    color: 'rgba(255, 255, 255, 0.3)',
  },
  horizontalListContainer: {
    width: SCREEN_WIDTH,
    height: CARD_HEIGHT + 40,
  },
  horizontalListContent: {
    paddingHorizontal: 16,
  },
  cardWrapper: {
    height: CARD_HEIGHT + 40,
  },
});

export default MovieSection;

