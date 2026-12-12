import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform, StyleSheet, View } from 'react-native';
import { initialWindowMetrics, SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Nav, Route } from './src/nav';
import Arcade from './src/screens/Arcade';
import Glossary from './src/screens/Glossary';
import Hats from './src/screens/Hats';
import Home from './src/screens/Home';
import Level from './src/screens/Level';
import Onboarding from './src/screens/Onboarding';
import Result from './src/screens/Result';
import Settings from './src/screens/Settings';
import { StoreProvider, useStore } from './src/store/store';
import { C } from './src/theme';

function Root() {
  const { state, ready } = useStore();
  const insets = useSafeAreaInsets();
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);
  const route = stack[stack.length - 1];

  const nav: Nav = {
    go: useCallback((r: Route) => setStack((s) => [...s, r]), []),
    back: useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), []),
    replace: useCallback((r: Route) => setStack((s) => [...s.slice(0, -1), r]), []),
    home: useCallback(() => setStack([{ name: 'home' }]), []),
  };

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) {
        nav.back();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [stack.length]);

  let screen: React.ReactNode;
  if (!ready) screen = <ActivityIndicator color={C.green} size="large" style={{ flex: 1 }} />;
  else if (!state.onboarded) screen = <Onboarding />;
  else {
    switch (route.name) {
      case 'home': screen = <Home nav={nav} />; break;
      case 'level': screen = <Level key={route.id} id={route.id} nav={nav} />; break;
      case 'result': screen = <Result key={`r-${route.id}`} {...route} nav={nav} />; break;
      case 'arcade': screen = <Arcade nav={nav} />; break;
      case 'glossary': screen = <Glossary nav={nav} />; break;
      case 'hats': screen = <Hats nav={nav} />; break;
      case 'settings': screen = <Settings nav={nav} />; break;
    }
  }

  return (
    <View style={[st.fill, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={st.frame}>{screen}</View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <StoreProvider>
        <StatusBar style="light" />
        <Root />
      </StoreProvider>
    </SafeAreaProvider>
  );
}

const st = StyleSheet.create({
  fill: { flex: 1, backgroundColor: C.bg },
  frame: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
});
