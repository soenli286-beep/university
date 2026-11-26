import { useNavigation, type NavigationProp } from '@react-navigation/native';

import type { CourseRoutes } from '../screens/CourseDetailsScreen';

type Course = CourseRoutes['CourseDetails'];

const courses: readonly Course[] = [
  { title: 'Digital Thinking', progress: 65 },
  { title: 'Computer Science', progress: 40 },
  { title: 'Web Development', progress: 25 },
  { title: 'Communication Skills', progress: 80 },
];

export function useCourses() {
  const navigation = useNavigation<NavigationProp<CourseRoutes>>();

  function openCourse(course: Course) {
    navigation.navigate('CourseDetails', course);
  }

  return { courses, openCourse };
}