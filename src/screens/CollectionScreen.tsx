import {View, Text, ScrollView, Dimensions, useColorScheme} from "react-native";
import CardItem from "../components/CardItem";
import { Card } from "../types/card";

// Récupère la largeur de l'écran
const screenWidth = Dimensions.get("window").width;
// Calcule la largeur d'une carte pour en afficher 3 par ligne, en tenant compte des marges
// 32px = 16px de padding à gauche et à droite de l'écran (px-4)
// 8px = espacement entre les cartes
const cardWidth = (screenWidth - 32) / 3 - 8;
// Calcule la hauteur de la carte en gardant un ratio de 7/5 (hauteur/largeur)
const cardHeight = cardWidth * (7 / 5);

    // Tableau de données de test pour afficher les cartes à l'écran
    const testsCards = [

        // --- TERRAINS ---
        { id: 1, number: "1", title: "NAVIRE PIRATE", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_001.webp?v=1718451296", rarity: { name: "Terrain" } },
        { id: 2, number: "2", title: "PORTAL", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_002.webp?v=1718451296", rarity: { name: "Terrain" } },

        // --- COMMUNES ---
        { id: 31, number: "31", title: "GARAGISTE (Laink)", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_031.webp?v=1718451296", rarity: { name: "Commune" } },
        { id: 32, number: "32", title: "GARAGISTE (Terracid)", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_032.webp?v=1718451297", rarity: { name: "Commune" } },

        // --- PEU COMMUNES ---
        { id: 81, number: "81", title: "SPIDERLAINK", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_081.webp?v=1718451297", rarity: { name: "Peu Commune" } },
        { id: 82, number: "82", title: "THORRACID", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_082.webp?v=1718451297", rarity: { name: "Peu Commune" } },

        // --- RARES ---
        { id: 131, number: "131", title: "CYBERLAINK", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_131.webp?v=1718451297", rarity: { name: "Rare" } },
        { id: 132, number: "132", title: "CYBERTERRA", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_132.webp?v=1718451297", rarity: { name: "Rare" } },

        // --- ULTRA RARES HOLO 1 (UR1) ---
        { id: 151, number: "151", title: "COWBOY (Laink)", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_151.webp?v=1718451297", rarity: { name: "Ultra rare holo 1" } },
        { id: 152, number: "152", title: "COWBOY (Terracid)", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_152.webp?v=1718451297", rarity: { name: "Ultra rare holo 1" } },
        { id: 153, number: "153", title: "POLICIER", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_153.webp?v=1718451297", rarity: { name: "Ultra rare holo 1" } },

        // --- ULTRA RARES HOLO 2 (UR2) ---
        { id: 163, number: "163", title: "MASTU", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_163.webp?v=1718451297", rarity: { name: "Ultra rare holo 2" } },
        { id: 164, number: "164", title: "G CRAMÉ", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_164.webp?v=1718451297", rarity: { name: "Ultra rare holo 2" } },

        // --- LÉGENDAIRES BRONZE ---
        { id: 170, number: "170", title: "VOYANT", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_170.webp?v=1718451310", rarity: { name: "Légendaire Bronze" } },
        { id: 171, number: "171", title: "PIERRE RONDIN", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_171.webp?v=1718451309", rarity: { name: "Légendaire Bronze" } },

        // --- LÉGENDAIRES ARGENT ---
        { id: 175, number: "175", title: "JACQUES FLANTIER", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_175.webp?v=1718451310", rarity: { name: "Légendaire Argent" } },
        { id: 176, number: "176", title: "RICHARD FLANTIER", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_176.webp?v=1718451309", rarity: { name: "Légendaire Argent" } },
        { id: 177, number: "177", title: "JEANINE", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_177.webp?v=1718451309", rarity: { name: "Légendaire Argent" } },

        // --- LÉGENDAIRES OR ---
        { id: 179, number: "179", title: "LAINK", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_179.webp?v=1718451310", rarity: { name: "Légendaire Or" } },
        { id: 180, number: "180", title: "TERRACID", image: "https://cdn.shopify.com/s/files/1/0683/2055/9412/files/Wankul_S1_180.webp?v=1718451310", rarity: { name: "Légendaire Or" } }
    ] as Card[];

export default function CollectionScreen() {
    // Récupère le thème de couleurs (clair ou sombre) de l'appareil
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    // Calcule le nombre de carte fantome à afficher pour compléter la dernière ligne de la grille (si nécessaire)
    const numberOfGhosts = (3 - (testsCards.length % 3)) % 3; // 0, 1 ou 2 cartes fantômes
    const ghostCards = Array.from({ length: numberOfGhosts });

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
            <View className="flex-row flex-wrap justify-between">

                {/* Affiche chaque carte du tableau testsCards en utilisant le composant CardItem */}
                {testsCards.map((card) => (
                    <CardItem key={card.id} card={card} width={cardWidth} height={cardHeight} isDark={isDark} />
                ))}

                {/* Affiche les cartes fantômes si nécessaire */}
                {ghostCards.map((_, index) => (
                    <View
                        key={`ghost-${index}`} // clé unique pour chaque carte fantôme
                        style={{ width: cardWidth, height: cardHeight }} // même taille que les cartes réelles
                    />
                ))}

            </View>
        </ScrollView>
    );
}