import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, StyleSheet, View, type ImageProps, type ViewStyle, type StyleProp } from 'react-native';
import { Image as CachedImage } from 'expo-image';

export function ExerciseImage({ source, style, resizeMode = 'cover', ...props }: ImageProps) {
  const container = useRef<React.ElementRef<typeof View>>(null);
  const [visible, setVisible] = useState(false);
  const checkVisibility = useCallback(() => {
    container.current?.measureInWindow((_x, y, width, height) => {
      const screenHeight = Dimensions.get('window').height;
      if (width > 0 && height > 0 && y < screenHeight && y + height > 0) setVisible(true);
    });
  }, []);
  useEffect(() => {
    if (visible) return;
    const timer = setInterval(checkVisibility, 800);
    return () => clearInterval(timer);
  }, [visible, checkVisibility]);
  return (
    <View ref={container} collapsable={false} onLayout={checkVisibility}
      style={[styles.container, style as StyleProp<ViewStyle>]}>
      {visible && <CachedImage
        source={source as React.ComponentProps<typeof CachedImage>['source']}
        style={styles.fill}
        contentFit={resizeMode === 'stretch' ? 'fill' : resizeMode === 'center' ? 'scale-down' : resizeMode === 'repeat' ? 'none' : resizeMode}
        cachePolicy="memory-disk"
        placeholder={{ blurhash: 'L02ZqD00fQ00~q%M00of00ay00ay' }}
        placeholderContentFit="cover"
        transition={150}
        accessibilityLabel={props.accessibilityLabel}
      />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#151019', overflow: 'hidden' },
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
});
