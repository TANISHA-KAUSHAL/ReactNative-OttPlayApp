import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import MovieSection from '../components/MovieSection';
import Banner from '../components/Banner';
import { COLORS } from '../constants.js';
import moviesData from '../assets/Movies.json';
// import widgetData from '../assets/Widget.json';
import { data } from '../service/api'
const HomeScreen = () => {
  // Navigation commented out
  const navigation = useNavigation();
  
  // Using local widget.json data instead of API
  // const widgets = widgetData.widgets;
  const [widgets, setWidgets] = useState([]);

  useEffect(() => {
    fetchWidgets();
  }, []);

  const fetchWidgets = async () => {
    try {
      const response = await data();
      console.log(response.data)
      const apiWidgets = response.data.result[0].active || [];
      setWidgets(apiWidgets);
    } catch (error) {
      console.log("Error fetching widgets:", error);
    }
  };

  const getMoviesByTitle = (title) => {
    const section = moviesData.result.find(s => s.title === title);
    return section?.details || [];
  };


  const handleMoviePress = (movie) => {
    console.log('Movie pressed:', movie.title || movie.name);
    // Video player navigation commented out - just show alert
    // Alert.alert('Movie Selected', movie.title || movie.name);
    navigation.navigate('Player', {
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      poster: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
    });
  };

  const renderWidget = ({ item, index }) => {
    const movies = getMoviesByTitle(item.title);

    if (index === 0) {
      return (
        <>
          <Banner movies={movies} onMoviePress={handleMoviePress} />
          <View style={styles.header}>
            <Text style={styles.headerTitle}>🎬 Movies</Text>
          </View>
        </>
      );
    }

    return (
      <MovieSection 
        section={{ title: item.title, details: movies }} 
        onMoviePress={handleMoviePress} 
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.listWrapper}>
        <FlatList
          data={widgets}
          renderItem={renderWidget}
          keyExtractor={(item, index) => item.id?.toString() || index.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.mainListContent}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  listWrapper: {
    flex: 1,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: COLORS.background,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.white,
  },
  mainListContent: {
    paddingBottom: 24,
  },
});

export default HomeScreen;
