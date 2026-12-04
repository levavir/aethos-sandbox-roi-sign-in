/* config.js: sign-in page settings for a sandbox environment (aethos-sandbox-omer or aethos-sandbox-roi). Nothing here is a secret.
   Copied from the product-sign-in repository; every system value was removed. Fill the two placeholders, per setup-guide.md:
   clientId: the OAuth client id of this sandbox's own Google Cloud project (same value as AUTH_CLIENT_ID in this sandbox's vault).
   appUrls: the /exec address of this sandbox's own deployment. The first one is the default.
   The app that opens this page passes its own address in the app parameter; an address not in the list is rejected and the default is used. */
var SIGNIN_CONFIG = {
  clientId: '690254224972-g54278l8n1ct517j01et468do4fp4gja.apps.googleusercontent.com',
  appUrls: [
    'https://script.google.com/macros/s/AKfycbyDz4IfT4xiqR9VoXrTHc66SrIxgiS8ZYY-WhPvSQPRH4uDEKvaVv_JxOs6TSugQjFP/exec'
  ],
  /* Used by index-next.html only; index.html ignores them. */
  signInWaitMs: 3000,
  signInWaitText: 'נכנסים...'
};
