import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../../styles/tabs._layout.styles';

export default function TabsLayout() {
  return (
    <View style={styles.wrapper}>
      <SafeAreaView style={styles.headerContainer} edges={['top']}>
        <View style={styles.headerContent}>
          <Text style={styles.logoText}>Foo News</Text>
        </View>
      </SafeAreaView>
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="index" options={{ tabBarLabel: 'News feed' }} />
        <Tabs.Screen name="create" options={{ tabBarLabel: 'Create article' }} />
        <Tabs.Screen name="article/[id]" options={{ href: null }} />
      </Tabs>
    </View>
  );
}