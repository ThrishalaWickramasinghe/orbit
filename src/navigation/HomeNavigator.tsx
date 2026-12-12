import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ArticleDetailsScreen } from '../features/articles/screens/ArticleDetailsScreen';
import { ArticlesScreen } from '../features/articles/screens/ArticlesScreen';
import { HeaderGreeting } from './HeaderGreeting';
import type { HomeStackParamList } from './types';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Articles"
        component={ArticlesScreen}
        options={{ title: 'ORBIT', headerRight: () => <HeaderGreeting /> }}
      />
      <Stack.Screen
        name="ArticleDetails"
        component={ArticleDetailsScreen}
        options={{ title: 'Article' }}
      />
    </Stack.Navigator>
  );
}
