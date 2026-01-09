import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { CARD_WIDTH, CARD_HEIGHT, IMAGE_BASE_URL, COLORS } from '../constants.js';

const MovieCard = ({ movie, onPress }) => {
  const rating = movie.vote_average?.toFixed(1) || 'N/A';

  return (
    <TouchableOpacity 
      style={styles.movieCard} 
      activeOpacity={0.8}
      onPress={() => onPress?.(movie)}
    >
      <View style={styles.posterContainer}>
        {movie.poster_path ? (
          <Image
            source={{ uri: `${IMAGE_BASE_URL}${movie.poster_path}` }}
            style={styles.poster}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.poster, styles.noPoster]}>
            <Text style={styles.noPosterText}>🎬</Text>
          </View>
        )}
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>⭐ {rating}</Text>
        </View>
      </View>
      <Text style={styles.movieTitle} numberOfLines={2}>
        {movie.title || movie.name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  movieCard: {
    width: CARD_WIDTH,
    marginRight: 12,
  },
  posterContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  poster: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 10,
  },
  noPoster: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  noPosterText: {
    fontSize: 40,
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'rgba(229, 9, 20, 0.9)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
  },
  ratingText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '600',
  },
  movieTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.white,
    marginTop: 8,
  },
});

export default MovieCard;

