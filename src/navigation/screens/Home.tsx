import { Button, Text } from '@react-navigation/elements';
import { StyleSheet, View } from 'react-native';
import { Motion } from '@legendapp/motion';

export function Home() {
  return (
      //@ts-expect-error // Motion has some issues with Typescript since React 19.
    <Motion.View style={styles.container} animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{duration: 5000} }>
      <Text>
      Open up 'src/App.tsx' to start working on your app!</Text>
      <Button screen="Profile" params={{ user: 'jane' }}>
        Go to Profile
      </Button>
      <Button screen="Settings">Go to Settings</Button>
    </Motion.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
});
