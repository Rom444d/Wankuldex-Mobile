import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SeasonScreen({navigation}: any) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <SafeAreaView className={`flex-1 justify-center items-center ${isDark ? "bg-slate-900" : "bg-white"}`}>
            <Text className={`text-2xl font-black mb-8 ${isDark ? "text-white" : "text-slate-900"}`}>
                Menu des Saisons
            </Text>

            {/* Bouton pour chnager de page */}
            <TouchableOpacity
                className="bg-blue-600 px-6 py-3 rounded-xl"
                onPress={() => navigation.navigate('Collection')}
            >
                <Text className="text-white font-bold text-lg">Voir la Collection</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}