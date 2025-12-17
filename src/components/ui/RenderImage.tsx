import React from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleProp, View, ViewStyle } from 'react-native';

type RenderImageProps = {
  source: ImageSourcePropType | { uri: string };
  style?: StyleProp<ImageStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
};

const RenderImage: React.FC<RenderImageProps> = ({
  source,
  style,
  containerStyle,
  resizeMode = 'cover',
}) => {
  return (
    <View style={containerStyle}>
      <Image source={source} style={style} resizeMode={resizeMode} />
    </View>
  );
};

export default RenderImage;
