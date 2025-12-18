import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import type { TasksStackParamList } from '@stacks/TasksStack';
import { useNavigation, type RouteProp } from '@react-navigation/native';
import { useDeleteTaskMutation, useGetTaskQuery } from '@store/api/taskApi';
import { Colors } from '@theme/colors';
import { Spacing } from '@theme/spacing';
import { FontSizes } from '@theme/fontSizes';
import { Fonts } from '@theme/fonts';
import RenderHeader from '@components/ui/RenderHeader';
import { FileText, NotebookText, SquarePen, Trash2 } from 'lucide-react-native';
import type { TasksNavigationProp } from '@navigation/types';
import SuccessToast from '@components/ui/SuccessToast';

type RouteProps = RouteProp<TasksStackParamList, 'TaskDetails'>;

export default function TaskDetails({ route }: { route: RouteProps }) {
  const { id } = route.params;
  const navigation = useNavigation<TasksNavigationProp>();
  const [showSuccess, setShowSuccess] = useState(false);

  const { data } = useGetTaskQuery(id);
  const [deleteTask] = useDeleteTaskMutation();
  const { title, description } = data?.data || {};

  const handleDeleteTask = async () => {
    try {
      await deleteTask(id).unwrap();
      setShowSuccess(true);
      navigation.goBack();
    } catch (error) {
      console.error('Delete Task Error:', error);
    }
  };

  const handleEditTask = async () => {
    navigation.navigate('EditTask', { id });
  };

  return (
    <View style={styles.container}>
      <RenderHeader title="Task Details" titleStyle={{ color: Colors.textPrimary }} />

      <View style={styles.contentContainer}>
        <View style={styles.card}>
          <View style={styles.sectionContainer}>
            <NotebookText size={24} color={Colors.primary} />
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Task Title</Text>
              <Text style={styles.valueText}>{title}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.sectionContainer}>
            <FileText size={18} color={Colors.primary} />
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Task Description</Text>
              <Text style={styles.description}>{description}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => handleDeleteTask()}
              style={[styles.button, styles.deleteBtn]}
            >
              <Trash2 size={18} color={Colors.error} />
              <Text style={styles.deleteText}>Delete Task</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleEditTask} style={[styles.button, styles.editBtn]}>
              <SquarePen size={18} color={Colors.primary} />
              <Text style={styles.editText}>Edit Task</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <SuccessToast
        message="The task has been permanently removed."
        isVisible={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </View>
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
    marginTop: Spacing.xxl,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  sectionContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  sectionHeader: {
    flexDirection: 'column',
    gap: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  sectionTitle: {
    fontFamily: Fonts.poppins.semiBold,
    fontSize: FontSizes.headingM,
    color: Colors.textPrimary,
  },
  valueText: {
    fontFamily: Fonts.poppins.semiBold,
    fontSize: FontSizes.bodyM,
    color: Colors.textSecondary,
  },

  description: {
    fontFamily: Fonts.poppins.regular,
    fontSize: FontSizes.bodyM,
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.primary,
    marginVertical: Spacing.md,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: 8,
  },

  deleteBtn: {
    borderWidth: 1,
    borderColor: Colors.error,
  },
  editBtn: {
    borderWidth: 1,
    borderColor: Colors.primary,
  },

  deleteText: {
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.error,
    fontSize: FontSizes.bodyM,
  },
  editText: {
    fontFamily: Fonts.poppins.semiBold,
    color: Colors.primary,
    fontSize: FontSizes.bodyM,
  },
});
