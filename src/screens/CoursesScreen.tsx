import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCourses } from '../hooks/useCourses';

export default function CoursesScreen() {
  const { courses, openCourse } = useCourses();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>My Courses</Text>

        {courses.map((course) => (
          <Pressable
            key={course.title}
            accessibilityRole="button"
            accessibilityLabel={course.title}
            onPress={() => openCourse(course)}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <Ionicons name="book-outline" size={29} color="#8D1B78" />

            <View style={styles.cardBody}>
              <Text style={styles.title}>{course.title}</Text>
              <Text style={styles.caption}>Course instructor</Text>

              <View style={styles.track}>
                <View style={[styles.fill, { width: `${course.progress}%` }]} />
              </View>

              <Text style={styles.caption}>{course.progress}% completed</Text>
            </View>

            <Ionicons name="chevron-forward" size={16} color="#8D1B78" />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F2F7' },
  content: { padding: 16, gap: 12 },
  heading: { fontSize: 24, fontWeight: '700', color: '#211D21' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  pressed: { backgroundColor: '#F1E4EF' },
  cardBody: { flex: 1, gap: 6 },
  title: { fontSize: 15, fontWeight: '700', color: '#211D21' },
  caption: { fontSize: 12, color: '#625C62' },
  track: { height: 5, borderRadius: 3, backgroundColor: '#ECE8EC', overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3, backgroundColor: '#8D1B78' },
});