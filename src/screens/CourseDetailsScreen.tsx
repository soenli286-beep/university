import { useRoute, type RouteProp } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export type CourseRoutes = {
  CourseDetails: {
    title: string;
    progress: number;
  };
};

export default function CourseDetailsScreen() {
  const { params } = useRoute<RouteProp<CourseRoutes, 'CourseDetails'>>();

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Text accessibilityRole="header" style={styles.title}>
        {params.title}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Course progress</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${params.progress}%` }]} />
        </View>
        <Text style={styles.progress}>{params.progress}% completed</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 16, backgroundColor: '#F7F2F7' },
  title: { fontSize: 28, fontWeight: '700', color: '#211D21' },
  card: { gap: 10, padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF' },
  label: { fontSize: 16, fontWeight: '600', color: '#211D21' },
  track: { height: 8, borderRadius: 4, backgroundColor: '#ECE8EC', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4, backgroundColor: '#8D1B78' },
  progress: { color: '#625C62' },
});