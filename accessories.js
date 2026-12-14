/* ===== ACCESSORIES - added after laptops.js =====
   One card per group. Each "specs" line is an option the customer can pick.
   To change a price: edit the number after price:
   To add an option: copy one { specs: "...", price: ... } line and change it.
   Photo name = brand + name in small letters with dashes, e.g. images/chargers-oraimo.jpg
================================================== */
const ACC = [
  { brand: "Earphones", name: "Other brands", variants: [
      { specs: "Ofia", price: 350 },
      { specs: "RXD", price: 350 },
      { specs: "Abj", price: 350 },
      { specs: "Doctor lee", price: 350 },
      { specs: "Fpm Stereo earphones", price: 350 },
      { specs: "Minniso", price: 350 },
      { specs: "Ofia x19 earphones", price: 360 },
      { specs: "S10 fpm earphones", price: 370 },
      { specs: "Calus earphones", price: 380 },
      { specs: "Type c calus", price: 450 },
      { specs: "Tecno EW 31c earphones", price: 450 },
      { specs: "Infinix xh01", price: 450 },
      { specs: "Bass oraimo 320s", price: 500 },
      { specs: "AWE05 airmars", price: 500 },
      { specs: "Awe07 type c", price: 600 }
  ] },
  { brand: "Earphones", name: "Amaya", variants: [
      { specs: "S11 Amaya earphones", price: 370 },
      { specs: "S12 Amaya earphone", price: 370 },
      { specs: "S13 Amaya earphones", price: 380 },
      { specs: "AEP 11 amaya", price: 450 }
  ] },
  { brand: "Earphones", name: "Floating Ark", variants: [
      { specs: "Floating ark m121", price: 470 },
      { specs: "Floating ark type c c121", price: 500 },
      { specs: "Floating ark hyme type c c-122", price: 500 }
  ] },
  { brand: "Neckbands", name: "All neckbands", variants: [
      { specs: "Amaya aeb-211", price: 1200 },
      { specs: "Floating ark N121", price: 1300 },
      { specs: "E10 Amaya", price: 1300 },
      { specs: "Amaya aeb-311", price: 1400 },
      { specs: "Floating ark N141", price: 1400 },
      { specs: "Oraimo 311", price: 2200 },
      { specs: "Amaya Asp02", price: 2400 },
      { specs: "Oraimo 611", price: 4000 }
  ] },
  { brand: "Earpods", name: "Other brands", variants: [
      { specs: "Coloured earpods", price: 550 },
      { specs: "I15", price: 550 },
      { specs: "I13", price: 550 },
      { specs: "M10", price: 600 },
      { specs: "Atw 323", price: 1100 },
      { specs: "Atw 19", price: 1200 }
  ] },
  { brand: "Earpods", name: "JX", variants: [
      { specs: "Tws 32 JX", price: 800 },
      { specs: "Ows 201 jx", price: 1100 },
      { specs: "Tws 28 jx", price: 1100 },
      { specs: "Ows 103 jx", price: 1200 },
      { specs: "Tws100 jx", price: 1200 },
      { specs: "Ows 204 JX", price: 1200 },
      { specs: "Tws 400 jx", price: 1400 }
  ] },
  { brand: "Earpods", name: "Amaya", variants: [
      { specs: "Atw 23 Amaya", price: 1200 },
      { specs: "Atw 330 Amaya", price: 1300 },
      { specs: "ATW-510 Amaya", price: 2300 }
  ] },
  { brand: "Earpods", name: "Floating Ark", variants: [
      { specs: "T221 floating ark", price: 1300 },
      { specs: "T222 floating ark", price: 1300 }
  ] },
  { brand: "Earpods", name: "Infinix and Tecno", variants: [
      { specs: "XE33 Infinix buds lite", price: 1400 },
      { specs: "Infinix xbud3 H5 xe36", price: 2100 },
      { specs: "Tecno true 1", price: 5800 }
  ] },
  { brand: "Earpods", name: "Oraimo", variants: [
      { specs: "otw 324", price: 2200 },
      { specs: "buds 324s", price: 2400 },
      { specs: "325 lite 2", price: 2400 },
      { specs: "323p buds", price: 2600 },
      { specs: "buds 625", price: 2800 },
      { specs: "373 buds", price: 3800 },
      { specs: "open snap air", price: 3900 }
  ] },
  { brand: "Headphones", name: "All headphones", variants: [
      { specs: "Shuer", price: 550 },
      { specs: "P47", price: 600 },
      { specs: "H300 / H310 Amaya", price: 2200 },
      { specs: "Abh03 Airmars (Black)", price: 2200 },
      { specs: "Abh03 Airmars (cream)", price: 2300 },
      { specs: "Aeb610 amaya", price: 2600 },
      { specs: "Oraimo ohp-316", price: 3000 },
      { specs: "Oraimo 317", price: 3000 }
  ] },
  { brand: "Memory cards", name: "4GB and 8GB", variants: [
      { specs: "4GB Calus", price: 650 },
      { specs: "8GB Amaya", price: 700 },
      { specs: "8GB Boost", price: 700 },
      { specs: "8GB Galactic", price: 700 }
  ] },
  { brand: "Memory cards", name: "16GB", variants: [
      { specs: "16GB Amaya", price: 750 },
      { specs: "16GB Calus", price: 800 },
      { specs: "16GB Galactic", price: 800 }
  ] },
  { brand: "Memory cards", name: "32GB", variants: [
      { specs: "32GB Calus", price: 1100 },
      { specs: "32GB Galactic", price: 1200 },
      { specs: "32GB Calus (2nd option)", price: 1300 },
      { specs: "32GB Sandisk", price: 1400 }
  ] },
  { brand: "Memory cards", name: "64GB and 128GB", variants: [
      { specs: "64GB Galactic", price: 1500 },
      { specs: "128GB Amaya", price: 2800 }
  ] },
  { brand: "Flash disks", name: "All flash disks", variants: [
      { specs: "2GB Calus", price: 600 },
      { specs: "64GB Calus", price: 1300 },
      { specs: "256GB Amaya", price: 3700 }
  ] },
  { brand: "Smartwatches", name: "JX", variants: [
      { specs: "Watch 2F jx", price: 1300 },
      { specs: "Watch 3 max jx", price: 2400 },
      { specs: "Watch 4pro jx", price: 2500 }
  ] },
  { brand: "Smartwatches", name: "Oraimo", variants: [
      { specs: "Osw809 Oraimo", price: 2600 },
      { specs: "Osw-823 Oraimo", price: 3000 },
      { specs: "Osw-807 Oraimo", price: 3700 },
      { specs: "Osw 824 oraimo", price: 4500 },
      { specs: "Osw-814L oraimo", price: 4500 },
      { specs: "Osw-831N Oraimo", price: 6500 }
  ] },
  { brand: "Smartwatches", name: "Amaya", variants: [
      { specs: "ASW04 Amaya", price: 2800 },
      { specs: "ASW30 Amaya", price: 4800 }
  ] },
  { brand: "Powerbanks", name: "10000mAh", variants: [
      { specs: "JX pb10", price: 750 },
      { specs: "Amaya p118", price: 1150 },
      { specs: "Amaya Apb-128", price: 1150 },
      { specs: "Amaya mag p119", price: 1200 },
      { specs: "Amaya f129", price: 1200 },
      { specs: "Floating ark p413", price: 1300 },
      { specs: "Floating ark pb02", price: 1500 },
      { specs: "Amaya p129", price: 2100 },
      { specs: "Infinix X10 pro pocket pb", price: 2100 },
      { specs: "Oraimo opb1103", price: 2200 },
      { specs: "Oraimo opb-7100Q", price: 2400 },
      { specs: "Oraimo OPB-7103c", price: 2700 },
      { specs: "Airmars apb13", price: 2000 }
  ] },
  { brand: "Powerbanks", name: "12000 to 24000mAh", variants: [
      { specs: "Ifinex p100", price: 1100 },
      { specs: "Ifinex p230", price: 1300 },
      { specs: "Ifinex p220", price: 1400 },
      { specs: "Tecno p202", price: 2100 },
      { specs: "Oraimo opb-7203c", price: 4100 }
  ] },
  { brand: "Powerbanks", name: "27000 to 30000mAh", variants: [
      { specs: "Infinix xp27", price: 2700 },
      { specs: "Amaya 320L", price: 2800 },
      { specs: "Tecno TPB301", price: 3800 },
      { specs: "Oraimo opb-1302", price: 4000 },
      { specs: "Oraimo opb-7270Q", price: 4200 },
      { specs: "Oraimo opb-7300Q", price: 4200 },
      { specs: "Oraimo laptop and phones (27600mAh)", price: 7500 }
  ] },
  { brand: "Powerbanks", name: "40000 to 50000mAh", variants: [
      { specs: "Oraimo opb-7401Q", price: 4970 },
      { specs: "Oraimo opb-7505Q", price: 7700 }
  ] },
  { brand: "Chargers", name: "Samsung", variants: [
      { specs: "Copy 25w adapter", price: 500 },
      { specs: "Copy 25w charger", price: 550 },
      { specs: "Copy 45w charger", price: 600 },
      { specs: "Original 15W 3 pin type c charger", price: 1500 },
      { specs: "Original 45w Samsung original adapter", price: 4000 }
  ] },
  { brand: "Chargers", name: "Oraimo", variants: [
      { specs: "10w micro", price: 550 },
      { specs: "10w type c", price: 550 },
      { specs: "12w micro", price: 600 },
      { specs: "10w powercube iphone", price: 600 },
      { specs: "12w Iphone", price: 600 },
      { specs: "20w c to c", price: 800 },
      { specs: "35w c to c", price: 1300 },
      { specs: "45w c to c", price: 2100 },
      { specs: "70w c to c", price: 4500 }
  ] },
  { brand: "Chargers", name: "Amaya", variants: [
      { specs: "6W Adapter", price: 450 },
      { specs: "Ad032 micro", price: 450 },
      { specs: "M06 2.4 micro", price: 450 },
      { specs: "AD-034 Type-C", price: 450 },
      { specs: "Ad 036 type c", price: 460 },
      { specs: "U110L Iphone", price: 500 },
      { specs: "Ad 26 micro", price: 500 },
      { specs: "Ad 28 micro", price: 500 },
      { specs: "Ad 28 type c", price: 500 },
      { specs: "Ad 17 type c", price: 500 },
      { specs: "U110c type c", price: 500 },
      { specs: "AD018L Iphone", price: 550 },
      { specs: "20w adapter c to c", price: 600 }
  ] },
  { brand: "Chargers", name: "Other brands", variants: [
      { specs: "Galactic charger", price: 450 },
      { specs: "Itel 5W", price: 450 },
      { specs: "Itel 12w", price: 500 },
      { specs: "Airmars 20W type c", price: 600 }
  ] },
  { brand: "Chargers", name: "Tecno", variants: [
      { specs: "6w micro", price: 550 },
      { specs: "18W 2x transformer", price: 650 },
      { specs: "Type c TCW uo1s", price: 650 },
      { specs: "65w c to c", price: 4100 }
  ] },
  { brand: "Chargers", name: "Floating Ark", variants: [
      { specs: "5w", price: 450 },
      { specs: "12w Adapter u221", price: 500 },
      { specs: "12w micro", price: 500 },
      { specs: "12W Type-C", price: 550 },
      { specs: "20w adapter", price: 650 },
      { specs: "20w c to c", price: 750 },
      { specs: "65w c to c adapter", price: 2500 }
  ] },
  { brand: "Chargers", name: "Infinix", variants: [
      { specs: "10w micro", price: 600 },
      { specs: "10w type c", price: 600 },
      { specs: "18w type c", price: 700 },
      { specs: "33w Type-C", price: 1100 },
      { specs: "45w type c", price: 1200 },
      { specs: "68w c to c", price: 3000 }
  ] },
  { brand: "Car chargers", name: "All car chargers", variants: [
      { specs: "Amaya DC adaptor (head)", price: 400 },
      { specs: "C2 amaya car charger", price: 400 },
      { specs: "Amaya acc-04 car charger", price: 500 },
      { specs: "Floating ark car charger", price: 550 },
      { specs: "Car02 car charger", price: 550 },
      { specs: "Acc20D airmars", price: 550 },
      { specs: "Occ-1152D Oraimo car charger", price: 650 },
      { specs: "Acc23D airmars", price: 750 },
      { specs: "Oraimo highway 15 occ-1152D+x93", price: 1100 }
  ] },
  { brand: "Modulators", name: "Oraimo modulator", variants: [
      { specs: "Oraimo modulator", price: 1500 }
  ] },
  { brand: "USB cables", name: "Oraimo", variants: [
      { specs: "114m micro", price: 400 },
      { specs: "114c type c", price: 450 },
      { specs: "114l Iphone cable", price: 450 },
      { specs: "OCD-152C Type-C yzbraid", price: 500 },
      { specs: "114m2", price: 500 },
      { specs: "OCD-114C2 Type-C 2 meters", price: 500 },
      { specs: "C to c 114cc", price: 500 },
      { specs: "2 in 1 cable", price: 500 },
      { specs: "OCD-118MCL 3 in 1", price: 600 }
  ] },
  { brand: "USB cables", name: "Amaya", variants: [
      { specs: "Amm01", price: 350 },
      { specs: "4 in 1 acd-x51", price: 400 },
      { specs: "C to c Acd-cc29", price: 400 },
      { specs: "Audio aux-01", price: 450 },
      { specs: "Audio type c aux-02", price: 500 }
  ] },
  { brand: "USB cables", name: "Other brands", variants: [
      { specs: "Infinix Type c cable", price: 400 },
      { specs: "Flame C1 type c cable", price: 400 },
      { specs: "JX Js14 micro", price: 400 },
      { specs: "Tecno Usb original micro", price: 400 }
  ] },
  { brand: "USB cables", name: "Floating Ark", variants: [
      { specs: "M121 micro 1.2m", price: 400 },
      { specs: "C to c cc221", price: 400 },
      { specs: "iPhone L121", price: 400 },
      { specs: "FCD-C131 Type-C 1.8m", price: 400 },
      { specs: "C to c 1.8m cc222", price: 450 }
  ] },
  { brand: "USB cables", name: "Airmars", variants: [
      { specs: "C to C CC02/CC01", price: 450 },
      { specs: "4 in 1 pd65w", price: 500 },
      { specs: "Pd240W 4 in 1 black", price: 500 },
      { specs: "Pd240w 4 in 1 green", price: 500 }
  ] },
  { brand: "Batteries", name: "Phone batteries", variants: [
      { specs: "5c Tecno copy", price: 400 },
      { specs: "5c Calus original", price: 400 },
      { specs: "3.7v rechargeable", price: 400 },
      { specs: "5c iaccess", price: 450 },
      { specs: "5c original itel", price: 450 },
      { specs: "25 bi calus", price: 450 },
      { specs: "5c Amaya", price: 500 }
  ] },
  { brand: "Batteries", name: "AA and AAA", variants: [
      { specs: "AAA calus batt 2 pairs", price: 400 },
      { specs: "AAA Amaya", price: 450 },
      { specs: "AA aldeepo", price: 450 },
      { specs: "AA Toceba", price: 600 },
      { specs: "AAA eveready", price: 1100 }
  ] },
  { brand: "Clippers", name: "All clippers", variants: [
      { specs: "Ailyons hair clipper", price: 2100 },
      { specs: "Oraimo ocl-230", price: 2500 },
      { specs: "Oraimo cl30c clipper", price: 2800 },
      { specs: "CL30 Oraimo clipper", price: 4000 }
  ] },
  { brand: "Hair smoothers", name: "Oraimo smoother", variants: [
      { specs: "Oraimo ors280", price: 3000 }
  ] },
  { brand: "Bluetooth speakers", name: "All speakers", variants: [
      { specs: "Robot speaker", price: 550 },
      { specs: "Obs-382 Oraimo BT", price: 2300 },
      { specs: "Oraimo space box air obs680", price: 6000 },
      { specs: "Boom oraimo obs75D", price: 7300 },
      { specs: "Oraimo space box obs682", price: 9800 }
  ] }
];
ACC.forEach((g, i) => PRODUCTS.push({
  id: 1001 + i, brand: g.brand, name: g.name, cat: "Accessories", variants: g.variants
}));
