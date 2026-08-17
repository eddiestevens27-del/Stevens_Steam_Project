const url: string = "https://store.steampowered.com/privacy_agreement/";
const privacyPattern: RegExp = /^https:\/\/store\.steampowered\.com\/privacy_agreement\/?$/i;

if (privacyPattern.test(url)) {
  console.log("Valid privacy URL");
}