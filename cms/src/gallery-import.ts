import type { Core } from '@strapi/strapi';
import fs from 'node:fs';
import path from 'node:path';

// [file name without .png, group, caption]. Order here is the order on the website.
const PHOTOS: [string, 'installations' | 'products', string][] = [
  ['tower-install-solar-mountain', 'installations', 'Installing a dish-antenna tower with solar power on a mountain ridge'],
  ['tower-snow-ridge', 'installations', 'Dish antennas on a tall tower in the snow'],
  ['antenna-handover-rooftop', 'installations', 'Handing over a sector antenna on a Kathmandu rooftop'],
  ['mimosa-dish-install', 'installations', 'Mimosa radio fitted to a dish antenna on a pole'],
  ['mimosa-ice-covered', 'installations', 'A Mimosa radio working through ice and frost'],
  ['mimosa-omni-pole', 'installations', 'Mimosa omni antenna and radio on a mast'],
  ['ligowave-cloud-radios', 'products', 'LigoWave cloud-managed wireless radios'],
  ['ligowave-5ghz-ac-radio', 'products', 'LigoWave 5 GHz AC radio with 20 dBi antenna'],
  ['mimosa-c5x-dish', 'products', 'Mimosa C5X radio with 25 dBi dish antenna'],
  ['mimosa-b5c-backhaul', 'products', 'Mimosa B5C 5 GHz 1 Gbps point-to-point backhaul'],
  ['mimosa-b5c-key-features', 'products', 'Mimosa B5c connectorized backhaul radio'],
  ['mimosa-c5c-long-range', 'products', 'Mimosa C5C long-range backhaul radio'],
  ['mimosa-c5c-bd6-kit', 'products', 'Mimosa C5C-BD6 point-to-point kit with two dish antennas'],
  ['twist-port-antenna', 'products', 'Twist-port antenna for Mimosa C5X and B5X'],
  ['dish-antenna-stock', 'products', 'Dish antennas for point-to-point links, 23 to 38 dBi'],
  ['ubiquiti-powerbeam-m5-400', 'products', 'Ubiquiti PowerBeam M5 400'],
  ['ubiquiti-r5ac-lite', 'products', 'Ubiquiti Rocket R5AC-Lite airMAX ac base station'],
  ['ubiquiti-litebeam-ac-gen2', 'products', 'Ubiquiti LiteBeam AC Gen2'],
  ['cambium-epmp1000-sector', 'products', 'Cambium ePMP 1000 with 19 dBi sector antenna'],
  ['cambium-cnpilot-501s', 'products', 'Cambium cnPilot e501S outdoor sector access point'],
  ['mikrotik-mantbox-19s-sector', 'products', 'MikroTik mANTBox 19s sector antenna with built-in router'],
  ['mikrotik-mantbox-19s-kit', 'products', 'MikroTik mANTBox 19s with included parts'],
  ['mikrotik-mantbox-19s-features', 'products', 'MikroTik mANTBox 19s features'],
  ['mikrotik-rb450gx4', 'products', 'MikroTik RB450Gx4 router'],
  ['ipcom-w63ap-ceiling', 'products', 'IP-COM W63AP ceiling access point'],
  ['ipcom-bs6-basestation', 'products', 'IP-COM BS6 5 GHz outdoor base station'],
  ['ipcom-ptp-backhaul', 'products', 'IP-COM 5 GHz point-to-point backhaul base station'],
  ['sector-omni-antennas', 'products', 'Sector and omni antennas, 12 to 21 dBi'],
  ['poe-switch-24v', 'products', '24 V passive PoE switch'],
  ['industrial-poe-switch', 'products', 'Industrial PoE switch'],
  ['hybrid-poe-solar', 'products', 'Hybrid PoE controller for solar-powered wireless sites'],
  ['optfocus-olt-ftth', 'products', 'Optfocus OLT for FTTH'],
  ['optfocus-epon-olt-4port', 'products', 'Optfocus 4-port EPON OLT'],
  ['optfocus-10g-managed-switch', 'products', 'Optfocus 10G managed switch'],
  ['optfocus-10g-dc-switch', 'products', 'Optfocus 10G DC-input managed switch'],
  ['hotel-wifi-login', 'products', 'Hotel WiFi guest login page'],
  ['network-design-diagram', 'products', 'Enterprise network design with two ISPs'],
  ['connectivity-banner', 'products', 'Connectivity solutions'],
  ['brand-cover-banner', 'products', 'Doppler Trade: one-stop solution for all connectivity services'],
];

const BASE_ORDER = 100;

export async function importGallery(strapi: Core.Strapi, root: string) {
  const dir = path.join(root, 'seed-images', 'gallery');
  if (!fs.existsSync(dir)) return;
  const docs = strapi.documents('api::gallery-item.gallery-item');

  const done = await docs.findMany({ filters: { sortOrder: { $gte: BASE_ORDER } }, limit: 1 });
  if (done.length) return; // already imported

  strapi.log.info('Importing gallery photos...');
  const old = await docs.findMany({ limit: 200 });
  for (const d of old) await docs.delete({ documentId: d.documentId });

  let order = BASE_ORDER;
  for (const [file, group, caption] of PHOTOS) {
    const filepath = path.join(dir, `${file}.png`);
    if (!fs.existsSync(filepath)) continue;
    const { size } = fs.statSync(filepath);
    const [up] = await strapi.plugin('upload').service('upload').upload({
      data: { fileInfo: { name: `${file}.png`, alternativeText: caption, caption } },
      files: { filepath, originalFilename: `${file}.png`, mimetype: 'image/png', size },
    });
    await docs.create({ data: { image: up.id, caption, group, sortOrder: order++ }, locale: 'en', status: 'published' });
  }
  strapi.log.info(`Gallery import finished: ${order - BASE_ORDER} photos.`);
}
