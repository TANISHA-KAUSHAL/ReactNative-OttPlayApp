import React, { useRef } from 'react';
import { StyleSheet, View, StatusBar, TouchableOpacity, Text } from 'react-native';
import Video from 'react-native-video';

const PlayerScreen = ({ route, navigation }) => {
  const { videoUrl, poster } = route.params;
  const videoRef = useRef(null);

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={handleBack}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Video
        ref={videoRef}
        source={{ uri: videoUrl }}
        style={styles.video}
        controls={true}              
        resizeMode="contain" 
        poster={poster}
        // onEnd={() => {
        //   navigation.goBack();  
        // }}
        repeat={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  video: {
    flex: 1,
    width: '100%',
  },
});

export default PlayerScreen;
