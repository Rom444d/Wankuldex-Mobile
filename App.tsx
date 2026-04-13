/// <reference types="nativewind/types" />
import {StatusBar} from 'expo-status-bar';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';

import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <AppNavigator/>
                {/* La StatusBar gère la couleur de l'heure et de la batterie en haut du téléphone */}
                <StatusBar style="auto" translucent={false} backgroundColor={isDark ? '#0f172a' : '#ffffff'}/>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}