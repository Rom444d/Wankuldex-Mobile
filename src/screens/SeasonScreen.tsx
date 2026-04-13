import {Text, TouchableOpacity, useColorScheme, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';


// Tableau de simulation des saisons
const SEASONS = [
    {id: 1, name: "Origins", color: "#345feb", cardCount: 180},
    {id: 2, name: "Campus", color: "#6eeb34", cardCount: 153},
    {id: 3, name: "Hors Serie", color: "#525252", cardCount: 40},
    {id: 4, name: "Battle", color: "#ff2724", cardCount: 180},
];

export default function SeasonScreen({navigation}: any) {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    // trier les saisons pour placer la saison "Hors Serie" à la fin
    const sortedSeasons = SEASONS.sort((a, b) => {
        if (a.name === "Hors Serie") return 1; // placer a après b
        if (b.name === "Hors Serie") return -1; // garder b après a
        return a.id - b.id  // Sinon : trier normalement par ID
    });

    return (
        <SafeAreaView className={`flex-1 ${isDark ? "bg-slate-900" : "bg-white"}`}>
            {/* Header */}
            <View className="px-6 pt-8 pb-6">
                <Text className={`text-4xl font-black tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                    Saisons Wankul
                </Text>
            </View>

            {/* Listes des saisons */}
            <View className="px-6 flex-1 gap-4">
                {sortedSeasons.map((season) => (
                    <TouchableOpacity
                        key={season.id}
                        onPress={() => navigation.navigate('Collection', { seasonId: season.id, seasonTitle: season.name })}
                        className={`p-5 rounded-2xl flex-row justify-between items-center ${
                            isDark ? "bg-slate-800" : "bg-white shadow-sm"
                        }`}
                        style={{shadowColor: "#000",
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.05,
                            shadowRadius: 8,
                            elevation: 2,
                        }}
                    >

                        {/* Nom de la saison */}
                        <View>
                            <Text className={`text-xl font-bold mb-1 ${isDark ? "text-white" : "text-slate-800"}`}>
                                {season.name}
                            </Text>
                        </View>

                        {/* Flèche décorative à droite */}
                        <Text className={`text-2xl ${isDark ? "text-slate-600" : "text-slate-300"}`}>
                            ›
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </SafeAreaView>
    );
}