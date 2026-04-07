export interface Card {
    id: number;
    number: string;
    title: string;
    image: string;
    imagePaysage: string;
    imagePaysageURL: string;
    imageUR: string;
    imageLeg: string;
    force: string;
    cost: string;
    rules: string;
    combo: string;
    quote: string;
    diamonds: string;
    tWinningEffect: string;
    tLosingEffect: string;
    tSpecialEffect: string;
    seasonId: number;
    artistId: number;
    effigyId: number;
    rarityId: number;
    rarity: {
        id: number;
        accronym: string;
        name: string;
        priority: number;
        txDrop: string;
        hasAchievement: boolean;
        achievementImg: string;
        isInFilter: boolean;
    };
    season: {
        id: number;
        number: string;
        name: string;
        status: string;
        priority: number;
        color: string;
        hasAchievement: boolean;
        achievementImg: string;
        isInFilter: boolean;
    };
    artist: {
        id: number;
        name: string;
        instagram: string | null;
        isInFilter: boolean;
    };
    effigy: {
        id: number;
        name: string;
        priority: number;
        isInFilter: boolean;
    };
}