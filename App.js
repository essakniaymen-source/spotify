import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import {
  initialWindowMetrics,
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { SPOTIFY_HTML } from './src/spotifyHtml';

function SpotifyScreen() {
  const insets = useSafeAreaInsets();
  const webViewRef = useRef(null);

  const insetScript = `
    (function() {
      var r = document.documentElement;
      r.style.setProperty('--sat', '${insets.top}px');
      r.style.setProperty('--sab', '0px');
    })();
    true;
  `;

  useEffect(() => {
    if (Platform.OS !== 'web' && webViewRef.current) {
      webViewRef.current.injectJavaScript(insetScript);
    }
  }, [insets.top, insets.bottom]);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <iframe
          srcDoc={SPOTIFY_HTML}
          title="Spotify"
          style={styles.webFrame}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <StatusBar style="light" translucent />
      <WebView
        ref={webViewRef}
        source={{
          html: SPOTIFY_HTML,
          baseUrl: 'https://spotify-local.app/',
        }}
        originWhitelist={['https://spotify-local.app', 'about:blank']}
        onShouldStartLoadWithRequest={(request) => request.url === 'about:blank' || request.url === 'https://spotify-local.app' || request.url.startsWith('https://spotify-local.app/')}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        allowsBackForwardNavigationGestures={false}
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        scalesPageToFit={false}
        injectedJavaScriptBeforeContentLoaded={insetScript}
        onLoadEnd={() => webViewRef.current?.injectJavaScript(insetScript)}
        bounces={false}
        overScrollMode="never"
        style={styles.webview}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <SpotifyScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  webview: {
    flex: 1,
    backgroundColor: '#121212',
  },
  webFrame: {
    borderWidth: 0,
    width: '100%',
    height: '100%',
    backgroundColor: '#121212',
  },
});
