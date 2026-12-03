import type { Core } from '@strapi/strapi';

type Block = Record<string, unknown>;
const p = (text: string): Block => ({ type: 'paragraph', children: [{ type: 'text', text }] });

const CATEGORIES: [string, string, string][] = [
  ['access-points', 'Access points', 'पहुँच बिन्दु'],
  ['switches-and-poe', 'Switches and PoE', 'स्विच र PoE'],
  ['olt-and-fibre', 'OLT and fibre', 'OLT र फाइबर'],
  ['routers', 'Routers', 'राउटर'],
];
const NEW_BRANDS = ['Cambium Networks', 'IP-COM'];

type P = { slug: string; name: string; brand: string; cat: string; images: string[]; summary: string; desc: string[]; specs: [string, string][] };

// Every spec below is printed on Doppler Trade's own product posts. Nothing is invented.
const PRODUCTS: P[] = [
  { slug: 'mimosa-b5c-backhaul', name: 'Mimosa B5C backhaul radio', brand: 'Mimosa', cat: 'radios-and-antennas', images: ['mimosa-b5c-backhaul', 'mimosa-b5c-key-features'],
    summary: '5 GHz point-to-point backhaul radio with up to 1.7 Gbps PHY rate.',
    desc: ['The Mimosa B5C is a 5 GHz, 1 Gbps-capable point-to-point backhaul radio. It is connectorized, so you can pair it with a dish antenna for long links.', 'Ask us for the exact IP throughput for your link.'],
    specs: [['Band', '5 GHz'], ['PHY rate', 'Up to 1.7 Gbps'], ['Latency', '2+ ms'], ['Wireless protocol', 'TDMA'], ['Type', 'Connectorized backhaul radio, MIMO']] },
  { slug: 'mimosa-c5c-long-range', name: 'Mimosa C5C backhaul radio', brand: 'Mimosa', cat: 'radios-and-antennas', images: ['mimosa-c5c-long-range'],
    summary: 'Wireless backhaul up to 100+ km with throughput up to 700 Mbps.',
    desc: ['The Mimosa C5C is a connectorized radio for long-distance wireless backhaul. It supports a wide frequency band and low latency, and runs from a 24 V DC power system.'],
    specs: [['Range', 'Up to 100+ km'], ['Throughput', 'Up to 700 Mbps'], ['Power', '24 V DC'], ['Latency', 'Low latency, wide frequency band support']] },
  { slug: 'mimosa-c5c-bd6-kit', name: 'Mimosa C5C-BD6 point-to-point kit', brand: 'Mimosa', cat: 'radios-and-antennas', images: ['mimosa-c5c-bd6-kit'],
    summary: 'Two C5C radios with two 23 dBi 5 GHz dish antennas, ready for a long-range link.',
    desc: ['A long-range point-to-point set: two Mimosa C5C radios and two dish antennas, with the antenna accessories included.', 'Includes two pairs of RP-SMA to N-male cables.'],
    specs: [['Part', 'C5C-BD6'], ['Radios', '2 x Mimosa C5C'], ['Antennas', '2 x dish, 23 dBi, 5 GHz'], ['Cables', '2 pairs RP-SMA to N-male']] },
  { slug: 'twist-port-antenna-c5x-b5x', name: 'Twist-port antenna for C5X and B5X', brand: 'Mimosa', cat: 'radios-and-antennas', images: ['twist-port-antenna'],
    summary: 'High-grade dish antenna for Mimosa C5X and B5X, up to 35 dBi.',
    desc: ['A high-performance twist-port dish antenna for the Mimosa C5X and B5X radios. Up to 35 dBi is possible; 30 dBi is currently available.'],
    specs: [['Fits', 'Mimosa C5X and B5X'], ['Gain', 'Up to 35 dBi (30 dBi currently available)']] },
  { slug: 'ubiquiti-powerbeam-m5-400', name: 'PowerBeam M5 400', brand: 'Ubiquiti', cat: 'radios-and-antennas', images: ['ubiquiti-powerbeam-m5-400'],
    summary: 'Long-range PTP/PTMP radio with antenna gain up to 25 dBi.',
    desc: ['The Ubiquiti PowerBeam M5 is a 5 GHz radio with an integrated dish for long-range point-to-point and point-to-multipoint links.'],
    specs: [['Model', 'PBE-M5-400'], ['Use', 'Long-range PTP / PTMP'], ['Antenna gain', 'Up to 25 dBi']] },
  { slug: 'ubiquiti-rocket-r5ac-lite', name: 'Rocket R5AC-Lite', brand: 'Ubiquiti', cat: 'radios-and-antennas', images: ['ubiquiti-r5ac-lite'],
    summary: 'airMAX ac base station, 500 Mbps throughput, 5 GHz 2x2 MIMO.',
    desc: ['The Ubiquiti Rocket R5AC-Lite uses unlicensed 5 GHz bands for long-distance links. It is a 2x2 MIMO radio and a cost-effective base station for links with low to moderate interference.', 'In the box: Gigabit PoE adapter (24 V, 0.5 A), power cord and quick start guide.'],
    specs: [['Model', 'R5AC-Lite-US'], ['Band', '5 GHz, 2x2 MIMO'], ['Throughput', '500 Mbps'], ['Ethernet', '1 x 10/100/1000'], ['Processor', '74Kc'], ['Build', 'UV stabilized, waterproof']] },
  { slug: 'ubiquiti-litebeam-ac-gen2', name: 'LiteBeam AC Gen2', brand: 'Ubiquiti', cat: 'radios-and-antennas', images: ['ubiquiti-litebeam-ac-gen2'],
    summary: 'airMAX ac CPE with a dedicated management radio.',
    desc: ['The Ubiquiti LiteBeam AC Gen2 is a compact airMAX ac client radio with a dedicated management radio.'],
    specs: [['Model', 'LBE-5AC-Gen2'], ['Type', 'airMAX ac CPE'], ['Management', 'Dedicated management radio']] },
  { slug: 'cambium-epmp-1000-19dbi-sector', name: 'ePMP 1000 with 19 dBi sector antenna', brand: 'Cambium Networks', cat: 'radios-and-antennas', images: ['cambium-epmp1000-sector'],
    summary: '5 GHz connectorized radio with a 19 dBi sector antenna, up to 30 users.',
    desc: ['A 5 GHz connectorized ePMP 1000 radio paired with a 19 dBi, 90/120 degree sector antenna. Built for long-distance coverage.', 'Ask us for the current price.'],
    specs: [['Band', '5 GHz'], ['Antenna', '19 dBi, 90/120 degree sector'], ['Users', 'Up to 30'], ['Coverage', 'Long distance']] },
  { slug: 'cambium-cnpilot-e501s', name: 'cnPilot e501S outdoor access point', brand: 'Cambium Networks', cat: 'access-points', images: ['cambium-cnpilot-501s'],
    summary: '802.11ac outdoor sector access point, IP67.',
    desc: ['The Cambium cnPilot e501S is an enterprise outdoor sector access point with 802.11ac and an IP67 rating.'],
    specs: [['Model', 'PL-501S000A-US'], ['Standard', '802.11ac'], ['Antenna gain', '10.5 dBi and 13 dBi'], ['Antenna', '90 to 120 degree integrated sector'], ['Rating', 'IP67']] },
  { slug: 'mikrotik-mantbox-19s', name: 'mANTBox 19s sector antenna', brand: 'MikroTik', cat: 'radios-and-antennas', images: ['mikrotik-mantbox-19s-sector', 'mikrotik-mantbox-19s-kit', 'mikrotik-mantbox-19s-features'],
    summary: '5 GHz 19 dBi sector antenna with a built-in router.',
    desc: ['The mANTBox 19s combines a 5 GHz 802.11a/n/ac radio and a 19 dBi MIMO sector antenna with a wireless router, so it is ready to use out of the box. It runs on a 720 MHz CPU with up to 31 dBm output power.', 'In the box: 24 V 0.8 A power adapter and Gigabit PoE injector.'],
    specs: [['Model', 'RB921GS-5HPacD-19S'], ['Band', '5 GHz 802.11a/n/ac, dual chain'], ['Antenna', '19 dBi, 120 degree beamwidth'], ['Ports', '1 x Gigabit Ethernet, 1 x SFP'], ['Power', '24 V passive PoE or 24 V DC']] },
  { slug: 'mikrotik-rb450gx4', name: 'RouterBOARD RB450Gx4', brand: 'MikroTik', cat: 'routers', images: ['mikrotik-rb450gx4'],
    summary: 'Five-port MikroTik RouterBOARD with power adapter.',
    desc: ['The MikroTik RB450Gx4 is a five-port RouterBOARD, supplied with a power adapter. Ask us for the full specifications.'],
    specs: [['Model', 'RB450Gx4'], ['Ethernet ports', '5']] },
  { slug: 'ipcom-w63ap', name: 'W63AP ceiling access point', brand: 'IP-COM', cat: 'access-points', images: ['ipcom-w63ap-ceiling'],
    summary: 'AC1200 Wave 2 MU-MIMO Gigabit ceiling access point.',
    desc: ['A cost-effective wireless access point for enterprises, mounted on the ceiling.'],
    specs: [['Model', 'W63AP'], ['Speed class', 'AC1200 Wave 2'], ['Bands', 'Dual band, 2.4 GHz and 5 GHz'], ['Features', 'PoE support, VLAN, MU-MIMO, load balance']] },
  { slug: 'ipcom-bs6', name: 'BS6 outdoor base station', brand: 'IP-COM', cat: 'radios-and-antennas', images: ['ipcom-bs6-basestation'],
    summary: '5 GHz 11n 300 Mbps base station built for harsh outdoor conditions.',
    desc: ['The IP-COM BS6 is a 5 GHz 11n 300 Mbps base station. It is IP65 rated, waterproof, rain-proof and dust-proof, and can be managed with a central management tool.'],
    specs: [['Band', '5 GHz, 11n'], ['Speed', '300 Mbps'], ['Rating', 'IP65'], ['Wind', 'Withstands under 200 km/h'], ['Protection', '6 kV lightning protection']] },
  { slug: 'ipcom-basestation-5ac', name: 'Basestation 5AC PtP backhaul', brand: 'IP-COM', cat: 'radios-and-antennas', images: ['ipcom-ptp-backhaul'],
    summary: '5 GHz 867 Mbps ipMAX ac Gigabit base station for PtP links over 20 km.',
    desc: ['A high-performance point-to-point backhaul connection built on a 5 GHz ipMAX ac Gigabit base station.'],
    specs: [['Band', '5 GHz'], ['Speed', '867 Mbps ipMAX ac'], ['Throughput', '450 Mbps'], ['Range', '20+ km'], ['Protection', '6000 V lightning protection'], ['Protocol', 'TDMA']] },
  { slug: 'sector-omni-antennas', name: 'Sector and omni antennas', brand: 'Telkmart', cat: 'radios-and-antennas', images: ['sector-omni-antennas'],
    summary: 'High-gain sector and omni antennas, 12 to 21 dBi.',
    desc: ['A range of sector and omni antennas with high gain and stable performance.'],
    specs: [['Gain options', '12, 16, 19 and 21 dBi'], ['Types', 'Sector and omni']] },
  { slug: 'ptp-dish-antennas', name: 'Dish antennas for PTP', brand: 'Doppler Trade', cat: 'radios-and-antennas', images: ['dish-antenna-stock'],
    summary: 'Dish antennas from 23 to 38 dBi for links of 2 to 300 km.',
    desc: ['All types of dish antennas for point-to-point links, in stock. Similar products: Rocket Dish and Mimosa.'],
    specs: [['Frequency', '5 GHz and 2.4 GHz'], ['Size', '0.3 to 1.8 m'], ['Gain', '23 to 38 dBi'], ['Distance', '2 to 300 km']] },
  { slug: 'poe-switch-24v-passive', name: '24 V passive PoE switch', brand: 'Doppler Trade', cat: 'switches-and-poe', images: ['poe-switch-24v'],
    summary: 'L2 manageable switch with 24 V passive PoE out.',
    desc: ['A 24 V passive PoE switch, best used with Mimosa C5C and C5X, UBNT PowerBeam and LiteBeam, airFiber and MikroTik access points.'],
    specs: [['Model', 'TS8100-15P-1G2FM'], ['Power in', 'DC 10 to 36 V'], ['Power out', '24 V passive PoE'], ['Management', 'L2 manageable']] },
  { slug: 'industrial-poe-switch', name: 'Industrial PoE switch', brand: 'Doppler Trade', cat: 'switches-and-poe', images: ['industrial-poe-switch'],
    summary: 'Industrial PoE switch with Gigabit ports and an uplink.',
    desc: ['An industrial PoE switch. Ask us for the model and full specifications.'],
    specs: [['Type', 'Industrial PoE switch']] },
  { slug: 'hybrid-poe-solar-controller', name: 'Hybrid PoE for wireless', brand: 'Doppler Trade', cat: 'switches-and-poe', images: ['hybrid-poe-solar'],
    summary: 'Solar hybrid PoE with a charge controller. Pure DC, solar first and then battery.',
    desc: ['A hybrid PoE unit for wireless sites that includes a charge controller. It uses solar first, then the battery.'],
    specs: [['Ports', 'Dual PoE port (2 LAN + 2 PoE)'], ['Output', '24 V 0.6 A / 48 V 0.5 A'], ['Solar', '12 V panel, max 120 W'], ['Battery', 'Max 65 Ah, standard design for 12 V lead acid'], ['Priority', 'First solar, then battery']] },
  { slug: 'optfocus-olt-ftth', name: 'OLT for FTTH', brand: 'Optfocus', cat: 'olt-and-fibre', images: ['optfocus-olt-ftth'],
    summary: '4, 8 or 16-port OLT with AC and DC power input.',
    desc: ['An Optfocus OLT for fibre-to-the-home networks.'],
    specs: [['PON ports', '4, 8 or 16'], ['Power input', 'AC and DC'], ['Uplink', '4 x 10G and 4 x 1G ports']] },
  { slug: 'optfocus-epon-olt-4-port', name: 'EPON OLT, 4 ports', brand: 'Optfocus', cat: 'olt-and-fibre', images: ['optfocus-epon-olt-4port'],
    summary: '4 EPON ports with 4 x 10G/1G SFP uplink, auto match.',
    desc: ['A 4-port EPON OLT from Optfocus with automatic matching of 10G and 1G SFP uplinks.'],
    specs: [['Downlink', '4 x EPON ports'], ['Uplink', '4 x 10GE SFP+ ports, auto match 10G/1G'], ['Also', '4 x GE uplink, console and management ports']] },
  { slug: 'optfocus-10g-managed-switch', name: '10G managed switch', brand: 'Optfocus', cat: 'switches-and-poe', images: ['optfocus-10g-managed-switch'],
    summary: '24 x Gigabit RJ45 ports and 4 x 10G SFP+ ports.',
    desc: ['A 1U 10G managed switch with redundant power supply.'],
    specs: [['Model', 'OFS-MXF4GT24'], ['Ports', '24 x 1000M RJ45, 4 x 10G SFP+'], ['Console', 'Console port and USB console port'], ['Power', 'Redundant DC input 36 to 72 V, integrated supply'], ['Size', '440 x 280 x 44 mm']] },
  { slug: 'optfocus-10g-dc-managed-switch', name: '10G DC-input managed switch', brand: 'Optfocus', cat: 'switches-and-poe', images: ['optfocus-10g-dc-switch'],
    summary: '10G managed switch that runs from DC input.',
    desc: ['An Optfocus 10G managed switch with DC input. Ask us for the full specifications.'],
    specs: [['Speed', '10G'], ['Power', 'DC input'], ['Management', 'Managed']] },
];

async function findFileId(strapi: Core.Strapi, name: string): Promise<number | null> {
  const f = await strapi.db.query('plugin::upload.file').findOne({ where: { name: `${name}.png` } });
  return f?.id ?? null;
}

export async function importProducts(strapi: Core.Strapi) {
  const products = (strapi.documents as any)('api::product.product');
  const marker = await products.findMany({ filters: { slug: 'mimosa-b5c-backhaul' }, limit: 1 });
  if (marker.length) return;
  strapi.log.info('Importing products...');

  const cats = (strapi.documents as any)('api::category.category');
  const catIds: Record<string, string> = {};
  for (const c of await cats.findMany({ locale: 'en', limit: 50 })) catIds[c.slug as string] = c.documentId;
  for (const [slug, en, ne] of CATEGORIES) {
    if (catIds[slug]) continue;
    const doc = await cats.create({ data: { name: en, slug }, locale: 'en', status: 'published' });
    await cats.update({ documentId: doc.documentId, locale: 'ne', data: { name: ne, slug }, status: 'published' });
    catIds[slug] = doc.documentId;
  }

  const brands = (strapi.documents as any)('api::brand.brand');
  const brandIds: Record<string, string> = {};
  for (const b of await brands.findMany({ limit: 100 })) brandIds[b.name as string] = b.documentId;
  let bo = Object.keys(brandIds).length;
  for (const name of [...NEW_BRANDS, 'Telkmart', 'Doppler Trade']) {
    if (brandIds[name]) continue;
    const doc = await brands.create({ data: { name, sortOrder: bo++ }, status: 'published' });
    brandIds[name] = doc.documentId;
  }

  let order = 10;
  for (const pr of PRODUCTS) {
    const ids: number[] = [];
    for (const f of pr.images) { const id = await findFileId(strapi, f); if (id) ids.push(id); }
    await products.create({
      data: {
        name: pr.name, slug: pr.slug, summary: pr.summary, description: pr.desc.map(p), images: ids,
        category: catIds[pr.cat], brand: brandIds[pr.brand], featured: false, sortOrder: order++,
        specs: pr.specs.map(([label, value]) => ({ label, value })),
      },
      locale: 'en', status: 'published',
    });
  }
  strapi.log.info(`Products import finished: ${PRODUCTS.length} products.`);
}
