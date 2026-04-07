import { Image } from 'expo-image'
import {View, Text, ScrollView, Dimensions, useColorScheme, StyleSheet} from "react-native";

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

    // Tableau de données pour générer les cartes à l'écran
    const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

    return (
        <ScrollView
            className={`flex-1 ${isDark ? "bg-slate-900" : "bg-white"}`}
            contentContainerStyle={{
                paddingTop: 64,
                paddingBottom: 80, // empèche les cartes d'être "coupées" par la barre de navigation
                paddingHorizontal: 16,
            }}
        >
            {/* Titre de la page */}
            <Text
                className={`text-3xl font-black mb-6 text-center tracking-widest ${
                    isDark ? "text-white" : "text-slate-900"
                }`}
            >
                Saison 1 - Origins
            </Text>

            {/* Conteneur pour la grille de cartes */}
            <View className="flex-row flex-wrap justify-between gap-y-4">

                {cards.map((card) => (
                    <View
                        key={card}
                        // Styles conditionnels pour les cartes en fonction du thème
                        className={`rounded-xl border-2 items-center justify-center shadow-sm overflow-hidden ${
                            isDark
                                ? "bg-slate-800 border-slate-700 shadow-lg"
                                : "bg-gray-100 border-gray-200"
                        }`}

                        style={{
                            width: cardWidth,
                            height: cardHeight,
                        }}
                    >

                        {/* Numéro de la carte */}
                        <Text
                            className={`font-bold text-sm ${
                                isDark ? "text-slate-500" : "text-gray-400"
                            }`}
                        >
                            #{card}
                        </Text>

                        {/* Carte de test */}
                        <Image
                            source="https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_GP_S2_028.webp"
                            style={StyleSheet.absoluteFill}
                            contentFit="cover"
                            transition={500}
                        />
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}