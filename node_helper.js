
const NodeHelper = require("node_helper");


module.exports = NodeHelper.create({
    start: function () {
        console.log("Starting node_helper for: " + this.name);
    },

    socketNotificationReceived: function (notification, payload) {
        if (notification === "FETCH_EPIC_GAMES") {
            this.fetchGames(payload);
        }
    },

    fetchGames: async function (config) {
        const locale = config.locale || "en-US";
        const country = config.country || "IN";
        const url = `https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=${locale}&country=${country}&allowCountries=${country}`;

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            const games = this.processData(data);
            this.sendSocketNotification("EPIC_GAMES_DATA", games);
        } catch (error) {
            console.error("[MMM-EpicFreeGames] Error fetching data:", error);
            this.sendSocketNotification("EPIC_GAMES_ERROR", error.message);
        }
    },

    processData: function (data) {
        if (!data || !data.data || !data.data.Catalog || !data.data.Catalog.searchStore) {
            return [];
        }

        const elements = data.data.Catalog.searchStore.elements;
        const freeGames = elements.filter((game) => {
            // Check if it has active promotional offers
            const hasPromotions = game.promotions &&
                game.promotions.promotionalOffers &&
                game.promotions.promotionalOffers.length > 0;

            // Some filtering to ensure it's actually free or effectively free
            // Usually the first offer in promotionalOffers is the current one
            if (!hasPromotions) return false;

            const offer = game.promotions.promotionalOffers[0].promotionalOffers[0];
            return offer && offer.discountSetting.discountPercentage === 0;
        });

        return freeGames.map((game) => {
            const offer = game.promotions.promotionalOffers[0].promotionalOffers[0];

            // Find a good image (Wide or Thumbnail)
            let imageUrl = "";
            // Prioritize OfferImageWide, then various others
            if (game.keyImages) {
                const wideImg = game.keyImages.find(img => img.type === "OfferImageWide");
                const tallImg = game.keyImages.find(img => img.type === "OfferImageTall");
                const thumbImg = game.keyImages.find(img => img.type === "Thumbnail");

                if (wideImg) imageUrl = wideImg.url;
                else if (tallImg) imageUrl = tallImg.url;
                else if (thumbImg) imageUrl = thumbImg.url;
            }

            return {
                title: game.title,
                description: game.description,
                image: imageUrl,
                startDate: offer.startDate,
                endDate: offer.endDate,
                currency: game.price?.totalPrice?.currencyCode || "USD",
                originalPrice: game.price?.totalPrice?.fmtPrice?.originalPrice || "N/A",
                discountPrice: game.price?.totalPrice?.fmtPrice?.discountPrice || "Free"
            };
        });
    }
});
