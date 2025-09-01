const tma = process.env.TMA;

async function GiftsLowerPrice() {
    // PEPE Gifts API
    const pepe = await fetch("https://portals-market.com/api/nfts/search?offset=0&limit=50&filter_by_collections=Plush+Pepe&status=listed", {
        method: "GET",
        headers: { "Authorization": tma }
    });

    const pepe_data = await pepe.json();
    const pepe_results = pepe_data.results;

    const pepe_lower_price = pepe_results.reduce((prev, curr) => {
        return Number(curr.price) < Number(prev.price) ? curr : prev;
    });
    // END PEPE Gifts API

    // CAP Gift API 
    const cap = await fetch('https://portals-market.com/api/nfts/search?offset=0&limit=50&filter_by_collections=Durov%27s+Cap&status=listed' , {
        method: "GET",
        headers: { "Authorization": tma }
    })
    const cap_data = await cap.json();
    const cap_results = cap_data.results;

    const cap_lower_price = cap_results.reduce((prev, curr) => {
        return Number(curr.price) < Number(prev.price) ? curr : prev;
    });
    // END CAP Gift API 

    // HEART Gift API
    const heart = await fetch("https://portals-market.com/api/nfts/search?offset=0&limit=50&filter_by_collections=Heart+Locket&status=listed" , {
        method: "GET",
        headers: { "Authorization": tma }
    })

    const heart_data = await heart.json();
    const heart_results = heart_data.results;

    const heart_lower_price = heart_results.reduce((prev, curr) => {
        return Number(curr.price) < Number(prev.price) ? curr : prev;
    });
    // END HEART Gift API

    return {
        pepe_lower_price,
        cap_lower_price,
        heart_lower_price
    }
}

export { GiftsLowerPrice }