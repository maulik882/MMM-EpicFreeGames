
Module.register("MMM-EpicFreeGames", {
    defaults: {
        updateInterval: 60 * 60 * 1000, // 1 hour
        locale: "en-US",
        country: "IN",
        maxWidth: "300px"
    },

    getStyles: function () {
        return ["MMM-EpicFreeGames.css"];
    },

    start: function () {
        this.games = [];
        this.loaded = false;
        this.error = null;
        this.sendSocketNotification("FETCH_EPIC_GAMES", this.config);
        setInterval(() => {
            this.sendSocketNotification("FETCH_EPIC_GAMES", this.config);
        }, this.config.updateInterval);
    },

    getDom: function () {
        const wrapper = document.createElement("div");
        wrapper.className = "efg-container";
        if (this.config.maxWidth) {
            wrapper.style.maxWidth = this.config.maxWidth;
        }

        if (this.error) {
            wrapper.innerHTML = "Error: " + this.error;
            return wrapper;
        }

        if (!this.loaded) {
            wrapper.innerHTML = "Loading Epic Free Games..."; // Simple loading text
            return wrapper;
        }

        if (this.games.length === 0) {
            wrapper.innerHTML = "No free games found currently.";
            return wrapper;
        }

        this.games.forEach((game) => {
            const card = document.createElement("div");
            card.className = "efg-card";

            // Image
            if (game.image) {
                const img = document.createElement("img");
                img.className = "efg-image";
                img.src = game.image;
                card.appendChild(img);
            }

            // Details
            const details = document.createElement("div");
            details.className = "efg-details";

            // Title
            const title = document.createElement("div");
            title.className = "efg-title";
            title.innerText = game.title;
            details.appendChild(title);

            // Promo Dates
            const promoInfo = document.createElement("div");
            promoInfo.className = "efg-promo-info";

            const endDate = new Date(game.endDate);
            const now = new Date();
            // Format as "Free Now - Ends Dec 18"
            const dateOptions = { month: 'short', day: 'numeric' };
            const dateStr = endDate.toLocaleDateString(this.config.locale, dateOptions);

            promoInfo.innerHTML = `<span class="efg-tag">FREE NOW</span> Ends ${dateStr}`;
            details.appendChild(promoInfo);

            // Price
            const price = document.createElement("div");
            price.className = "efg-price";
            // Show old price crossed out
            price.innerHTML = `<span class="efg-old-price">${game.originalPrice}</span> <span class="efg-new-price">Free</span>`;
            details.appendChild(price);

            card.appendChild(details);
            wrapper.appendChild(card);
        });

        return wrapper;
    },

    socketNotificationReceived: function (notification, payload) {
        if (notification === "EPIC_GAMES_DATA") {
            this.games = payload;
            this.loaded = true;
            this.error = null;
            this.updateDom();
        } else if (notification === "EPIC_GAMES_ERROR") {
            this.error = payload;
            this.updateDom();
        }
    }
});
