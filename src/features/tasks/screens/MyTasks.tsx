import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import WelcomeUser from '@features/tasks/components/WelcomeUser';
import { Fonts } from '@theme/fonts';
import { FontSizes } from '@theme/fontSizes';
import TaskCard from '@features/tasks/components/TaskCard';
import { useGetAllTaskQuery } from '@store/api/taskApi';
import type { Task } from '@features/tasks/types/task';
import { useNavigation } from '@react-navigation/native';
import type { TasksNavigationProp } from '@navigation/types';

export default function MyTasks() {
  const navigation = useNavigation<TasksNavigationProp>();

  const { data, isLoading } = useGetAllTaskQuery({});

  const tasks: Task[] = data?.data?.myTasks || [];

  return (
    <ScrollView style={styles.container}>
      <WelcomeUser />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>My Tasks</Text>

        <View
          style={{
            paddingTop: Spacing.md,
            gap: Spacing.sm,
          }}
        >
          {tasks?.map(task => (
            <TouchableOpacity
              key={task._id}
              onPress={() => navigation.navigate('TaskDetails', { id: task._id })}
            >
              <TaskCard
                title={task.title}
                description={task.description}
                backgroundImage={require('../../../../assets/tasks/25fb3b2d6eb7953ade95c4208edda9036cc69d69.png')}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
  },
  contentContainer: {
    marginVertical: Spacing.xxl,
  },
  title: {
    fontSize: FontSizes.headingM,
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.textPrimary,
  },
});
