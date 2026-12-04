import {
  DEFAULT_CORPORATE_CONFIG,
  mergeCorporateConfig,
} from "../lib/corporate-config";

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

check("exactly four cards", full.cards.length === 4);
check("card slots are stable", full.cards.map((c) => c.id).join(",") === "card-1,card-2,card-3,card-4");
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
check("hero/feature roles stay fixed", full.cards.map((c) => c.variant).join(",") === "hero,hero,feature,feature");
check("whatsapp number stays numeric", mergeCorporateConfig({ site: { whatsappNumber: "+91 88777-29992" } }).site.whatsappNumber === "918877729992");

console.log(`\n${failures === 0 ? "CORPORATE OK" : `${failures} FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
