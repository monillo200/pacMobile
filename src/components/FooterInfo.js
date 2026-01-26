import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function FooterInfo({ containerStyle }) {
  const { user } = useAuth();

  return (
    <View style={[styles.userDataBar, containerStyle]}>
      <Text
        style={styles.userText}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {user?.nombre} {user?.apellido} | {user?.dni} | {user?.idemp || '---'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  userDataBar: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 20, // Match Home styling
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    // Elevation removed here to be cleaner as a footer strip, or kept low
  },
  userText: {
    color: '#0047BB', // Match Home Blue
    fontSize: 14,
    textAlign: 'center',
    // Universal Light Font logic
    ...Platform.select({
      android: { fontFamily: 'sans-serif-light' },
      ios: { fontWeight: '300' },
      default: { fontWeight: '300' }
    }),
    letterSpacing: -0.8,
    opacity: 0.7
  }
});