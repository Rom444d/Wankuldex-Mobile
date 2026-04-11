import {View, Text, FlatList, Dimensions, useColorScheme, ActivityIndicator } from "react-native";
import CardItem from "../components/CardItem";
import useCards from "../hooks/useCards";

// Récupère la largeur de l'écran
const screenWidth = Dimensions.get("window").width;
// Calcule la largeur d'une carte pour en afficher 3 par ligne, en tenant compte des marges
// 32px = 16px de padding à gauche et à droite de l'écran (px-4)
// 8px = espacement entre les cartes
const cardWidth = (screenWidth - 32) / 3 - 8;
// Calcule la hauteur de la carte en gardant un ratio de 7/5 (hauteur/largeur)
const cardHeight = cardWidth * (7 / 5);

export default function CollectionScreen() {
    // Récupère le thème de couleurs (clair ou sombre) de l'appareil
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    const { cards, isLoading } = useCards();

    // Ecran de chargement pendant la récupération des cartes
    if (isLoading && cards.length === 0) {
        return (
            <View className={`flex-1 justify-center items-center ${isDark ? "bg-slate-900" : "bg-white"}`}>
                <ActivityIndicator size="large" color={isDark ? "#ffffff" : "#0f172a"} />
                <Text className={`mt-4 font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
                    Chargement du Wankuldex...
                </Text>
            </View>
        );
    }


    const renderHeader = () => (
        <Text className={`text-3xl font-black mb-6 text-center tracking-widest ${isDark ? "text-white" : "text-slate-900"}`}>
            Saison 1 - Origins
        </Text>
    );

    return (
        <View className={`flex-1 ${isDark ? "bg-slate-900" : "bg-white"}`}>
            <FlatList
                data={cards}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{gap: 12}}
                contentContainerStyle={{
                    paddingTop: 64,
                    paddingBottom: 80,
                    paddingHorizontal: 16,
                }}
                renderItem={({item}) => (
                    <View style={{marginBottom: 12}}>
                        <CardItem card={item} width={cardWidth} height={cardHeight} isDark={isDark}/>
                    </View>
                )}
                ListHeaderComponent={renderHeader}
            />
        </View>
    );
}