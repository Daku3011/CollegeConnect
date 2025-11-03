import { useColorScheme as _useColorScheme } from 'react-native';
import { useEffect } from 'react';
import * as SystemUI from 'expo-system-ui';

export default function useColorScheme() {
  const theme = _useColorScheme();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(theme === 'dark' ? '#000' : '#fff');
  }, [theme]);

  return theme;
}
