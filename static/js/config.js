// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23390517171',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'quiztonic.online_reward',
        interstitial: 'quiztonic.online_inter',
        anchor: 'quiztonic.online_anchor', // sticks to the bottom of the screen
        bfg_top: 'quiztonic.online_d1',
        bfg_quiz_home: 'quiztonic.online_d2',
        bfg_quiz_start: 'quiztonic.online_d2',
        bfg_result: 'quiztonic.online_d3',
        bfg_content: 'quiztonic.online_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
