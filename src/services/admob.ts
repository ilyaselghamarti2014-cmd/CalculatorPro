import {
    AdMob,
    BannerAdPosition,
    BannerAdSize,
    BannerAdPluginEvents,
    BannerAdOptions,
    InterstitialAdPluginEvents
} from "@capacitor-community/admob";

const APP_ID = "ca-app-pub-745734750950747~4468473017";

const BANNER_ID = "ca-app-pub-745734750950747/7108902624";

const INTERSTITIAL_ID = "ca-app-pub-7457347570950747/1932597568";

let operationCount = 0;
let lastInterstitialTime = 0;

export async function initializeAds() {
    await AdMob.initialize({
        initializeForTesting: false
    });
}

export async function showBanner() {
    const options: BannerAdOptions = {
        adId: BANNER_ID,
        adSize: BannerAdSize.BANNER,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
        isTesting: false
    };

    await AdMob.showBanner(options);
}

export async function hideBanner() {
    await AdMob.hideBanner();
}

export async function increaseOperationCounter() {
    operationCount++;

    const now = Date.now();

    if (operationCount >= 5 && now - lastInterstitialTime >= 60000) {
        operationCount = 0;
        lastInterstitialTime = now;

        await showInterstitial();
    }
}

export async function showInterstitial() {
    try {
        await AdMob.prepareInterstitial({
            adId: INTERSTITIAL_ID,
            isTesting: false
        });

        await AdMob.showInterstitial();

    } catch (e) {
        console.log("Interstitial Error", e);
    }
}

AdMob.addListener(
    BannerAdPluginEvents.Loaded,
    () => {
        console.log("Banner Loaded");
    }
);

AdMob.addListener(
    InterstitialAdPluginEvents.Loaded,
    () => {
        console.log("Interstitial Loaded");
    }
);

AdMob.addListener(
    InterstitialAdPluginEvents.Dismissed,
    () => {
        console.log("Interstitial Closed");
    }
);

export {
    APP_ID,
    BANNER_ID,
    INTERSTITIAL_ID
};