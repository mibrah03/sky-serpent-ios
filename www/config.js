// Sky Serpent settings. Edit this file, then run:  npm run sync
window.SKY_CONFIG = {
  // From RevenueCat > Project settings > API keys > your Google Play app (starts with "goog_")
  revenueCatGoogleKey: 'PASTE_GOOGLE_KEY_HERE',
  // Only needed later for the iPhone version (starts with "appl_")
  revenueCatAppleKey: 'appl_pRSSdFHCWxvRvNOEFBMuxdJxoYi',
  // Turn on to see purchase details in Android Studio's Logcat while testing
  debugPurchases: false,
  // Shown in Settings and in the in-app privacy policy. Use the same email as your Play listing.
  contactEmail: 'skyserpentgame@gmail.com',
  // Public web address of your privacy policy (the same link you give Google Play)
  privacyPolicyUrl: 'https://mibrah03.github.io/sky-serpent/#privacy',
  // Firebase (cloud save + challenge). Firebase console > Project settings > Your apps > Web app > Config
  firebase: {
    apiKey: 'AIzaSyD78QI3p9lvb1tF0xsfCjx9_IXBXdfwK0E',
    authDomain: 'sky-serpent.firebaseapp.com',
    projectId: 'sky-serpent',
    appId: '1:31632914194:web:b020d26772fdd8cdef25cb'
  },
  // Launch challenge. Keep active: false until the official rules are published.
  challenge: {
    active: false,
    prize: '$25 gift card',
    winners: 10,
    endDate: '2027-01-31',              // last day to finish (inclusive)
    rulesUrl: 'PASTE_OFFICIAL_RULES_LINK_HERE'
  },
  // Rewarded ads (players choose to watch). The AdMob APP ID goes in
  // android/app/src/main/res/values/strings.xml (admob_app_id).
  adsEnabled: true,
  admob: {
    // AdMob > Apps > Sky Serpent > Ad units > your Rewarded unit (has a /)
    rewardedId: 'ca-app-pub-8657158036741904/7583934328',
    // iPhone: AdMob > Apps > Sky Serpent (iOS) > Rewarded unit. Until this is filled in, iPhone shows test ads.
    rewardedIdIos: 'ca-app-pub-8657158036741904/5533955637',
    // Keep true while testing so you only see Google's test ads. Set false for the real release.
    testMode: false
  }
};
