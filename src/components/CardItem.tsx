import React from 'react';
import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { Card } from "../types/card";


// Element nécessaire pour afficher une carte dans la CollectionScreen
interface CardItemProps {
    card: Card; // l'objet de type Card à afficher
    width: number; // la largeur de la carte calculée
    height: number; // la hauteur de la carte calculée
    isDark: boolean; // indique si le thème sombre est activé
}

/**
 * Retourne la couleur de bordure en fonction de la rareté de la carte et du thème sombre
 * @param rarityName le nom de la rareté de la carte (ex: "Légendaire Or")
 * @param isDark indique si le thème sombre est activé
 * @returns une chaîne de caractères représentant la couleur hexadécimale de la bord
 */
const getRarityColor = (rarityName: string, isDark: boolean) => {
    switch (rarityName) {
        case 'Légendaire Bronze':
            return '#CD7F32';
        case 'Légendaire Argent':
            return isDark ? '#C0C0C0' : '#A9A9A9';
        case 'Légendaire Or':
            return '#FFD700';
        default:
            return isDark ? "#334155" : "#e2e8f0";
    }
};

export default function CardItem({ card, width, height, isDark }: CardItemProps) {
    const borderColor = getRarityColor(card.rarity.name, isDark);

    return (
        <View
            className={`rounded-xl items-center justify-center overflow-hidden`}
            style={{
                width: width,
                height: height,
                borderWidth: 2,
                borderColor: borderColor,
                marginBottom: 8,
            }}
        >

            {/* Numéro derrière l'image de la carte */}
            <Text className={`font-bold text-sm ${isDark ? "text-slate-500" : "text-gray-400"}`}>
                #{card.number}
            </Text>

            {/* Image de la carte */}
            <Image
                source={card.image}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                transition={500}
            />
        </View>
    );
}