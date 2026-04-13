import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useColorScheme} from 'react-native';

import SeasonScreen from '../screens/SeasonScreen';
import CollectionScreen from '../screens/CollectionScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <Stack.Navigator
            initialRouteName="Seasons"
            screenOptions={{
                headerStyle: { backgroundColor: isDark ? '#0f172a' : '#ffffff' },
                headerTintColor: isDark ? '#ffffff' : '#0f172a',
                headerShadowVisible: true,
            }}
        >
            <Stack.Screen name="Seasons" component={SeasonScreen} options={{ headerShown: false}}/>
            <Stack.Screen name="Collection" component={CollectionScreen} options={{title: 'Ma Collection'}}/>
        </Stack.Navigator>
    );
}