import {
  DEFAULT_CORPORATE_CARDS,
  DEFAULT_CORPORATE_CONFIG,
  mergeCorporateConfig,
} from "../lib/corporate-config";
import {
  DEFAULT_PRODUCT_PAGES,
  mergeProductPages,
} from "../lib/corporate-products-config";
import { sanitiseCorporateOrder } from "../lib/corporate-orders";
import { googleRedirectUri, isCorporateHost, siteForHost } from "../lib/google-auth";

let failures = 0;
const check = (label: string, pass: boolean) => {
  console.log(`  ${pass ? "OK  " : "FAIL"}  ${label}`);
  if (!pass) failures += 1;
};

console.log("\ncorporate config");

const full = mergeCorporateConfig({
  site: {
    enabled: false,
    subdomain: "  BULK-2  ",
    hostname: "bulk.example.com",
    heroTitleAccent: "Jackets.",
  },
  cards: [
    { title: "Custom tees", image: "/uploads/corporate/tee.jpg", href: "/tshirts", enabled: true },
    { title: "Custom hoodies", image: "javascript:alert(1)", href: "javascript:alert(1)", enabled: false },
  ],
});

check("five default cards", full.cards.length === 5);
check("round neck is the third hero card", full.cards.filter((c) => c.variant === "hero").map((c) => c.title).join("|") === "Custom tees|Custom hoodies|Round Neck T-Shirts");
check("card slots are stable", full.cards.map((c) => c.id).join(",") === "card-1,card-2,card-3,card-4,card-5");
check("site on/off is honoured", full.site.enabled === false);
check("subdomain is lowercased and cleaned", full.site.subdomain === "bulk-2");
check("hostname is accepted", full.site.hostname === "bulk.example.com");
check("hero accent is editable", full.site.heroTitleAccent === "Jackets.");
check("card title is editable", full.cards[0].title === "Custom tees");
check("card image is editable", full.cards[0].image === "/uploads/corporate/tee.jpg");
check("unsafe image URL is rejected", full.cards[1].image === DEFAULT_CORPORATE_CONFIG.cards[1].image);
check("unsafe link is rejected", full.cards[1].href === DEFAULT_CORPORATE_CONFIG.cards[1].href);
check("card visibility is honoured", full.cards[1].enabled === false);
check("missing cards keep their defaults", full.cards[3].title === DEFAULT_CORPORATE_CONFIG.cards[3].title);
check("hero/feature roles stay fixed", full.cards.map((c) => c.variant).join(",") === "hero,hero,hero,feature,feature");
check("whatsapp number stays numeric", mergeCorporateConfig({ site: { whatsappNumber: "+91 88777-29992" } }).site.whatsappNumber === "918877729992");

const extra = mergeCorporateConfig({
  cards: [
    ...DEFAULT_CORPORATE_CONFIG.cards,
    { variant: "hero", title: "Custom Jackets", image: "/uploads/corporate/jacket.jpg", href: "/tshirts" },
  ],
});
check("admin can add a fourth hero card", extra.cards.filter((c) => c.variant === "hero").length === 4);
check("new hero card keeps the hero content fields", extra.cards[5].title === "Custom Jackets" && extra.cards[5].detail === DEFAULT_CORPORATE_CARDS[0].detail);
check("hero cards are capped at four", mergeCorporateConfig({
  cards: Array.from({ length: 10 }, () => ({ variant: "hero", title: "Extra" })),
}).cards.filter((c) => c.variant === "hero").length === 4);

console.log("\ncorporate product pages");
const pages = mergeProductPages({
  polo: { title: "My Polo", basePrice: 800, fabrics: ["Cotton", "Spun"], details: ["Line one"] },
  roundNeck: { fabrics: [], gallery: ["javascript:alert(1)", "/uploads/corporate/tee.jpg"] },
});
check("product title is editable", pages.polo.title === "My Polo");
check("product price is editable", pages.polo.basePrice === 800);
check("fabric list is editable", pages.polo.fabrics.join(",") === "Cotton,Spun");
check("empty fabric list is allowed", pages.roundNeck.fabrics.length === 0);
check("unsafe gallery URL is rejected", pages.roundNeck.gallery[0] === DEFAULT_PRODUCT_PAGES.roundNeck.gallery[0]);
check("safe gallery URL is kept", pages.roundNeck.gallery[1] === "/uploads/corporate/tee.jpg");
check("hoodie keeps its defaults", pages.hoodie.title === DEFAULT_PRODUCT_PAGES.hoodie.title);
const styled = mergeProductPages({
  polo: {
    colors: [{ name: "Coffee", hex: "7b4b2a", image: "/uploads/corporate/coffee.png", backImage: "javascript:bad" }],
    slabs: [{ min: 2, max: 4, label: "2-4 pcs", price: 700 }],
  },
});
check("colour name is editable", styled.polo.colors[0].name === "Coffee");
check("hex is normalised", styled.polo.colors[0].hex === "#7b4b2a");
check("colour image is editable", styled.polo.colors[0].image === "/uploads/corporate/coffee.png");
check("unsafe back image is rejected", styled.polo.colors[0].backImage === DEFAULT_PRODUCT_PAGES.polo.colors[0].backImage);
check("pricing slab is editable", styled.polo.slabs.length === 1 && styled.polo.slabs[0].price === 700);
check("slab range is ordered", styled.polo.slabs[0].min === 2 && styled.polo.slabs[0].max === 4);
check("seven quantity slabs by default", DEFAULT_PRODUCT_PAGES.polo.slabs.length === 7);
check("quantity labels match the palette", DEFAULT_PRODUCT_PAGES.polo.slabs.map((s) => s.label).join(",") === "2,3-10,11-20,21-50,51-75,76-100,100 and above");
check("polo fabrics are the four requested", DEFAULT_PRODUCT_PAGES.polo.fabrics.join("|") === "Activewear|Spun|100% Cotton|Cotton Spandex");
check("polo colours are the seven requested", DEFAULT_PRODUCT_PAGES.polo.colors.length === 7);
check("fabric prices have seven steps", DEFAULT_PRODUCT_PAGES.polo.fabricPrices["cotton spandex"].join(",") === "750,712,677,643,610,580,550");
check("fabric prices are editable", mergeProductPages({ polo: { fabricPrices: { Activewear: [1, 2, 3, 4, 5, 6, 7] } } }).polo.fabricPrices.activewear.join(",") === "1,2,3,4,5,6,7");
check("round neck uses the same colours", DEFAULT_PRODUCT_PAGES.roundNeck.colors.map((c) => c.name).join(",") === DEFAULT_PRODUCT_PAGES.polo.colors.map((c) => c.name).join(","));
check("round neck fabrics are the three requested", DEFAULT_PRODUCT_PAGES.roundNeck.fabrics.join("|") === "Activewear|100% Cotton|Cotton Spandex");
check("round neck fabric prices have seven steps", DEFAULT_PRODUCT_PAGES.roundNeck.fabricPrices["100% cotton"].join(",") === "450,427,406,385,366,348,330");
check("four XL removed from every size list", Object.values(DEFAULT_PRODUCT_PAGES).every((page) => page.sizes.includes("4XL") === false));
check("four XL removed from product copy", Object.values(DEFAULT_PRODUCT_PAGES).every((page) => page.details.every((line) => !line.includes("4XL"))));
check("hoodie starts at ₹1100", DEFAULT_PRODUCT_PAGES.hoodie.basePrice === 1100);
check("hoodie colours are black, gray, wine, navy", DEFAULT_PRODUCT_PAGES.hoodie.colors.map((c) => c.name).join(",") === "Black,Gray,Wine,Navy");
check("hoodie prices step down about 5%", DEFAULT_PRODUCT_PAGES.hoodie.slabs.map((s) => s.price).join(",") === "1100,1045,993,943,896,851,809");

console.log("\ncorporate orders");
const order = sanitiseCorporateOrder({
  customer: { fullName: "Asha", phone: "9876543210", email: "asha@example.com" },
  items: [{ title: "Polo T-Shirt", size: "M", quantity: 2, fabric: "Cotton" }],
  totals: { pieces: 2, total: 1339 },
  isSample: true,
  logoDataUrl: "data:image/png;base64,iVBORw0KGgo=",
  voiceNoteDataUrl: "javascript:alert(1)",
  additionalMessage: "Blue logo please",
});
check("valid order is accepted", order !== null);
check("sample flag is stored", order?.isSample === true);
check("logo data URL is kept", order?.logoDataUrl.startsWith("data:image/png") === true);
check("unsafe voice note is rejected", order?.voiceNoteDataUrl === "");
check("additional message is stored", order?.additionalMessage === "Blue logo please");
check("order without contact is rejected", sanitiseCorporateOrder({ items: [{}] }) === null);

console.log("\ncorporate google oauth");
check("corporate host is recognised", isCorporateHost("corporate.pangoapparels.com"));
check("corporate host maps to corporate site", siteForHost("corporate.pangoapparels.com").includes("corporate.pangoapparels.com"));
check("corporate callback URI is used", googleRedirectUri("corporate.pangoapparels.com").includes("corporate.pangoapparels.com/api/auth/google/callback"));
check("unknown host falls back to retail", !siteForHost("evil.example.com").includes("corporate"));

console.log(`\n${failures === 0 ? "CORPORATE OK" : `${failures} FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
