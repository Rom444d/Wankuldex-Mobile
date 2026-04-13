/// <reference types="nativewind/types" />
import {StatusBar} from 'expo-status-bar';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <AppNavigator/>
                {/* La StatusBar gère la couleur de l'heure et de la batterie en haut du téléphone */}
                <StatusBar style="auto"/>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}