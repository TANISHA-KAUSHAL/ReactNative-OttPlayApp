import React, { useRef, useState } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Video from 'react-native-video';

const { width } = Dimensions.get('window');

const VideoPlayer = ({ uri, poster }) => {

  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);

  return (
    <View style={styles.container}>
      <Video
        ref={videoRef}
        source={{ uri }}
        style={styles.video}
        controls={true}            
        resizeMode="contain"      
        poster={poster}   
        paused={paused}
        onEnd={() => setPaused(true)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000',
  },
  video: {
    width: width,
    height: width * (9 / 16),
  },
});

export default VideoPlayer;