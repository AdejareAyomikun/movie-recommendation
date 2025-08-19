import { Stack } from 'expo-router';
import React from 'react';

const rootLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="genres" />
    </Stack>
  );
}

export default rootLayout;