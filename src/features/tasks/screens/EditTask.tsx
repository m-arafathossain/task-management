import { ScrollView, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import { Colors } from '@theme/colors';
import RenderHeader from '@components/ui/RenderHeader';
import { Spacing } from '@theme/spacing';
import FormInput from '@components/ui/FormInput';
import type { AddTaskForm, AddTaskFormErrors } from '@features/tasks/types/task';
import MultilineFormInput from '@components/ui/MultilineFormInput';
import RenderButton from '@components/ui/RenderButton';
import SuccessToast from '@components/ui/SuccessToast';

export default function EditTask() {
  const [task, setTask] = useState<AddTaskForm>({
    title: '',
    description: '',
  });

  const [formErrors, setFormErrors] = useState<AddTaskFormErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (key: 'title' | 'description', value: string) => {
    setTask(prev => ({ ...prev, [key]: value }));
    setFormErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const validateForm = (): boolean => {
    const errors: AddTaskFormErrors = {};

    if (!task.title.trim()) errors.title = 'Title is required';
    if (!task.description.trim()) errors.description = 'Description is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpdateTask = async () => {
    if (!validateForm()) return;
  };

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerSpacing}>
        <RenderHeader title="Edit Task" titleStyle={{ color: Colors.textPrimary }} />
      </View>

      <View style={styles.inputContainer}>
        <FormInput
          title="Task Title"
          value={task.title}
          onChangeText={text => handleChange('title', text)}
          placeholder="e.g. Task title"
          containerStyle={{ paddingVertical: Spacing.sm }}
          error={formErrors.title}
        />

        <MultilineFormInput
          title="Description"
          value={task.description}
          onChangeText={text => handleChange('description', text)}
          placeholder="e.g. Include details"
          containerStyle={{ paddingVertical: Spacing.sm }}
          multiline
          numberOfLines={5}
          error={formErrors.description}
        />

        <RenderButton
          title={'Update Task'}
          onPress={handleUpdateTask}
          containerStyle={{ marginTop: Spacing.lg }}
        />
      </View>

      <SuccessToast
        isVisible={showSuccess}
        message="Your task has been added successfully."
        onClose={() => setShowSuccess(false)}
      />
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
  headerSpacing: {
    marginBottom: Spacing.lg,
  },
  inputContainer: {
    marginTop: Spacing.md,
  },
});
