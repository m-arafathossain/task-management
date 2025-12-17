import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import BootSplash from 'react-native-bootsplash';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import RootNavigator from './src/navigation/RootNavigator';
import { persistor, store } from './src/store';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [appReady, setAppReady] = useState(false);

  useEffect(() => {
    const init = async () => {};
    init().finally(() => {
      setAppReady(true);
    });
  }, []);

  const handleBeforeLift = async () => {
    await BootSplash.hide({ fade: true });
  };

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={null} onBeforeLift={handleBeforeLift}>
        <SafeAreaProvider>
          <NavigationContainer theme={isDarkMode ? DarkTheme : DefaultTheme}>
            <StatusBar
              barStyle={isDarkMode ? 'light-content' : 'dark-content'}
              backgroundColor={isDarkMode ? '#000' : '#fff'}
            />
            {appReady && <RootNavigator />}
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
