import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Card } from "../types/card";

const CACHE_KEY = "@cards_cache";
const API_URL = "https://wankul.fr/apps/proxy/api/wankuldex/cards";

export default function useCards() {
    const [cards, setCards] = useState<Card[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCards = async () => {
        try {
            // Essaye de lire le cache
            const cachedData = await AsyncStorage.getItem(CACHE_KEY);
            if (cachedData) {
                setCards(JSON.parse(cachedData));
                setIsLoading(false);
            }

            // Récupère les données de l'API
            const response = await fetch(API_URL);
            if (!response.ok) {
                console.error("Erreur lors de la connexion à l'API");
                return;
            }
            const data = await response.json();
            const apiCards = data.cards ? data.cards : data;

            const season1Cards = apiCards.filter((card: Card) => {
                return card.season?.name === "Origins";
            });

            // Met à jour l'écran et sauvagarde dans le cache
            setCards(season1Cards);
            await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(season1Cards));

        } catch (error) {
            console.error("Erreur lors de la récupération des cartes :", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        void fetchCards();
    }, []);

    return { cards, isLoading };
}