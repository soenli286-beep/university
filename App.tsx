import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ForgotScreen from './src/screens/ForgotScreen';

import HomeScreen from './src/screens/HomeScreen';
import CoursesScreen from './src/screens/CoursesScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import ResultsScreen from './src/screens/ResultsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
<<<<<<< HEAD
=======
import AssignmentsScreen from './src/screens/AssignmentsScreen';
import CampusMapScreen from './src/screens/CampusMapScreen';
import FocusTimerScreen from './src/screens/FocusTimerScreen';
import GpaCalculatorScreen from './src/screens/GpaCalculatorScreen';
import CourseDetailScreen from './src/screens/CourseDetailScreen';
import ExamScheduleScreen from './src/screens/ExamScheduleScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AttendanceScreen from './src/screens/AttendanceScreen';
import TranscriptScreen from './src/screens/TranscriptScreen';
import CafeteriaMenuScreen from './src/screens/CafeteriaMenuScreen';
import RoomBookingScreen from './src/screens/RoomBookingScreen';
import ShuttleBusScreen from './src/screens/ShuttleBusScreen';
import LectureNotesScreen from './src/screens/LectureNotesScreen';
import TeacherContactScreen from './src/screens/TeacherContactScreen';
import DormitoryScreen from './src/screens/DormitoryScreen';
import EventsScreen from './src/screens/EventsScreen';
import ClubsScreen from './src/screens/ClubsScreen';
>>>>>>> 0afaec4345b39542dc3c7725de6b7333d830b4d6
import ServicesScreen from './src/screens/ServicesScreen';

import ScholarshipScreen from './src/screens/ScholarshipScreen';
import StudentIDScreen from './src/screens/StudentIDScreen';
import AcademicCalendarScreen from './src/screens/AcademicCalendarScreen';
import StudyMaterialsScreen from './src/screens/StudyMaterialsScreen';
import CareerCenterScreen from './src/screens/CareerCenterScreen';
import InternshipScreen from './src/screens/InternshipScreen';
import LostFoundScreen from './src/screens/LostFoundScreen';
import FAQScreen from './src/screens/FAQScreen';
import TuitionFeeScreen from './src/screens/TuitionFeeScreen';
import StudentSupportScreen from './src/screens/StudentSupportScreen';

import GpaCalculatorScreen from './src/screens/GpaCalculatorScreen';
import CampusMapScreen from './src/screens/CampusMapScreen';
import AssignmentsScreen from './src/screens/AssignmentsScreen';
import FocusTimerScreen from './src/screens/FocusTimerScreen';
import CourseDetailsScreen from './src/screens/CourseDetailsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Home: 'home-outline',
  Courses: 'book-outline',
  Schedule: 'calendar-outline',
  Results: 'stats-chart-outline',
  Profile: 'person-outline',
  More: 'apps-outline',
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#8D1B78',
        tabBarInactiveTintColor: '#999',
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={tabIcons[route.name] ?? 'ellipse-outline'}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Courses" component={CoursesScreen} />
      <Tab.Screen name="Schedule" component={ScheduleScreen} />
      <Tab.Screen name="Results" component={ResultsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen
        name="More"
        component={ServicesScreen}
        options={{ title: 'Қосымша' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
<<<<<<< HEAD
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Forgot" component={ForgotScreen} />
          <Stack.Screen name="Main" component={MainTabs} />

          <Stack.Screen name="Scholarship" component={ScholarshipScreen} />
          <Stack.Screen name="StudentID" component={StudentIDScreen} />
          <Stack.Screen name="AcademicCalendar" component={AcademicCalendarScreen} />
          <Stack.Screen name="StudyMaterials" component={StudyMaterialsScreen} />
          <Stack.Screen name="CareerCenter" component={CareerCenterScreen} />
          <Stack.Screen name="Internship" component={InternshipScreen} />
          <Stack.Screen name="LostFound" component={LostFoundScreen} />
          <Stack.Screen name="FAQ" component={FAQScreen} />
          <Stack.Screen name="TuitionFee" component={TuitionFeeScreen} />
          <Stack.Screen name="StudentSupport" component={StudentSupportScreen} />

          <Stack.Screen
            name="GpaCalculator"
            component={GpaCalculatorScreen}
            options={{ headerShown: true, title: 'GPA калькуляторы' }}
          />
          <Stack.Screen name="CampusMap" component={CampusMapScreen} />
          <Stack.Screen name="Assignments" component={AssignmentsScreen} />
          <Stack.Screen name="FocusTimer" component={FocusTimerScreen} />

          <Stack.Screen
            name="CourseDetails"
            component={CourseDetailsScreen}
            options={{ headerShown: true, title: 'Course details' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
=======
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Forgot" component={ForgotScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Assignments" component={AssignmentsScreen} />
        <Stack.Screen name="CampusMap" component={CampusMapScreen} />
        <Stack.Screen name="FocusTimer" component={FocusTimerScreen} />
        <Stack.Screen name="GpaCalculator" component={GpaCalculatorScreen} />
        <Stack.Screen name="CourseDetail" component={CourseDetailScreen} />
        <Stack.Screen name="ExamSchedule" component={ExamScheduleScreen} />
        <Stack.Screen name="Library" component={LibraryScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Attendance" component={AttendanceScreen} />
        <Stack.Screen name="Transcript" component={TranscriptScreen} />
        <Stack.Screen name="CafeteriaMenu" component={CafeteriaMenuScreen} />
        <Stack.Screen name="RoomBooking" component={RoomBookingScreen} />
        <Stack.Screen name="ShuttleBus" component={ShuttleBusScreen} />
        <Stack.Screen name="LectureNotes" component={LectureNotesScreen} />
        <Stack.Screen name="TeacherContact" component={TeacherContactScreen} />
        <Stack.Screen name="Dormitory" component={DormitoryScreen} />
        <Stack.Screen name="Events" component={EventsScreen} />
        <Stack.Screen name="Clubs" component={ClubsScreen} />
    
        <Stack.Screen name="Scholarship" component={ScholarshipScreen} />
        <Stack.Screen name="StudentID" component={StudentIDScreen} />
        <Stack.Screen name="AcademicCalendar" component={AcademicCalendarScreen} />
        <Stack.Screen name="StudyMaterials" component={StudyMaterialsScreen} />
        <Stack.Screen name="CareerCenter" component={CareerCenterScreen} />
        <Stack.Screen name="Internship" component={InternshipScreen} />
        <Stack.Screen name="LostFound" component={LostFoundScreen} />
        <Stack.Screen name="FAQ" component={FAQScreen} />
        <Stack.Screen name="TuitionFee" component={TuitionFeeScreen} />
        <Stack.Screen name="StudentSupport" component={StudentSupportScreen} />
      </Stack.Navigator>
    </NavigationContainer>
>>>>>>> 0afaec4345b39542dc3c7725de6b7333d830b4d6
  );
}