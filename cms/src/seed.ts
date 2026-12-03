import type { Core } from '@strapi/strapi';
import fs from 'node:fs';
import path from 'node:path';

type Block = Record<string, unknown>;
const p = (text: string): Block => ({ type: 'paragraph', children: [{ type: 'text', text }] });
const h = (text: string): Block => ({ type: 'heading', level: 2, children: [{ type: 'text', text }] });

async function upload(strapi: Core.Strapi, dir: string, file: string) {
  const filepath = path.join(dir, file);
  const { size } = fs.statSync(filepath);
  const [res] = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: file, alternativeText: file.replace(/\.png$/, '').replace(/-/g, ' ') } },
    files: { filepath, originalFilename: file, mimetype: 'image/png', size },
  });
  return res.id as number;
}

async function create(strapi: Core.Strapi, uid: string, data: Record<string, unknown>, ne?: Record<string, unknown>) {
  const doc = await (strapi.documents as any)(uid).create({ data, locale: 'en', status: 'published' });
  if (ne) {
    await (strapi.documents as any)(uid).update({ documentId: doc.documentId, locale: 'ne', data: ne, status: 'published' });
  }
  return doc;
}

const PRIVACY: Block[] = [
  p('This policy explains what Doppler Trade Pvt. Ltd. ("we", "us") collects when you use dopplertrade.com.np and how we handle it.'),
  h('What we collect'),
  p('When you send an inquiry we collect the name, phone number, email address and message you type, and the product you asked about. Our web server also keeps standard technical logs such as IP address, browser type and the pages requested.'),
  h('How we use it'),
  p('We use your details to reply to your inquiry, prepare quotes and provide support. We do not sell your personal data and we do not use it for advertising.'),
  h('Sharing and storage'),
  p('We share data only with service providers that help us run the website, such as our hosting provider, and when the law requires it. Data is stored on servers we control. We keep inquiries for as long as needed to serve you, then delete them.'),
  h('Cookies'),
  p('This website uses only the cookies it needs to work, such as remembering your language. We do not use advertising or tracking cookies.'),
  h('Our apps'),
  p('Mobile apps we publish on the Google Play Store and Apple App Store describe the data they collect in their store listings. This policy applies to those apps unless the app has its own policy. To ask about or delete data held by an app, contact us at the email below.'),
  h('Your rights'),
  p('You can ask us to show, correct or delete the personal data we hold about you. Email us and we will reply within a reasonable time.'),
  h('Contact'),
  p('Doppler Trade Pvt. Ltd., get@dopplertrade.com.np, 9851026726.'),
];

const TERMS: Block[] = [
  p('By using dopplertrade.com.np you agree to these terms. If you do not agree, please do not use the website.'),
  h('Information on this website'),
  p('We take care to keep product details, specifications and availability accurate. They may change without notice and are not an offer. Prices are given only in a written quote.'),
  h('Quotes and orders'),
  p('A quote is valid for the period stated in it. An order is confirmed only when we confirm it in writing and any agreed payment is received.'),
  h('Software and app development'),
  p('Software and app projects are covered by a separate written agreement that sets the scope, price, schedule and ownership of the work.'),
  h('Intellectual property'),
  p('The content of this website, including text, logos and photos, belongs to Doppler Trade Pvt. Ltd. or its suppliers. Brand names such as LigoWave, Mimosa, Ubiquiti, Optfocus and MikroTik belong to their owners.'),
  h('Limits of liability'),
  p('To the extent the law allows, we are not liable for losses that arise from using this website or relying on its content.'),
  h('Governing law'),
  p('These terms follow the laws of Nepal.'),
  h('Contact'),
  p('Doppler Trade Pvt. Ltd., get@dopplertrade.com.np, 9851026726.'),
];

export async function seed(strapi: Core.Strapi, dir: string) {
  const img = {
    logo: await upload(strapi, dir, 'logo.png'),
    tower: await upload(strapi, dir, 'tower.png'),
    site: await upload(strapi, dir, 'site-ebc.png'),
    cloud: await upload(strapi, dir, 'ligowave-cloud.png'),
    hotspot: await upload(strapi, dir, 'ligowave-hotspot.png'),
    mimosa: await upload(strapi, dir, 'mimosa-c5x.png'),
  };

  await create(strapi, 'api::site-setting.site-setting', {
    legalName: 'Doppler Trade Pvt. Ltd.',
    tagline: 'Reliable network equipment and custom software for your business',
    phone: '9851026726',
    phone2: '9848840095',
    whatsapp: '9779851026726',
    email: 'get@dopplertrade.com.np',
    address: 'Nepal (add the full address in Strapi: Site settings)',
    facebookUrl: 'https://www.facebook.com/dopplertrade',
    aboutTitle: 'About Doppler Trade Pvt. Ltd.',
    aboutText:
      'Doppler Trade Pvt. Ltd. supplies wireless and telecom equipment from brands such as LigoWave and Mimosa, and builds mobile apps and software. We help ISPs, hotels and businesses connect sites near and far, including remote mountain locations in Nepal.',
    logo: img.logo,
    heroImage: img.tower,
    aboutImage: img.site,
  }, {
    legalName: 'Doppler Trade Pvt. Ltd.',
    tagline: 'तपाईंको व्यवसायका लागि भरपर्दो नेटवर्क उपकरण र कस्टम सफ्टवेयर',
    aboutTitle: 'डप्लर ट्रेड प्रा. लि. को बारेमा',
    aboutText:
      'डप्लर ट्रेड प्रा. लि. ले LigoWave र Mimosa जस्ता ब्रान्डका वायरलेस तथा टेलिकम उपकरण आपूर्ति गर्छ, र मोबाइल एप तथा सफ्टवेयर बनाउँछ। हामी नेपालका दुर्गम पहाडी क्षेत्रसहित नजिक र टाढाका स्थानहरू जोड्न ISP, होटल र व्यवसायलाई सहयोग गर्छौं।',
  });

  const cat = await create(strapi, 'api::category.category', { name: 'Radios and antennas', slug: 'radios-and-antennas' },
    { name: 'रेडियो र एन्टेना', slug: 'radios-and-antennas' });

  const brands: Record<string, any> = {};
  let order = 0;
  for (const name of ['LigoWave', 'Mimosa', 'Ubiquiti', 'Optfocus', 'MikroTik']) {
    brands[name] = await (strapi.documents as any)('api::brand.brand').create({ data: { name, sortOrder: order++ }, status: 'published' });
  }

  const products = [
    {
      name: 'Cloud-managed wireless radios', slug: 'ligowave-cloud-managed-radios', brand: 'LigoWave', image: img.cloud,
      summary: 'Long-range PTP/PTMP and hospitality WiFi, managed from a free cloud controller.',
      description: [p('A family of outdoor radios and access points for long-range links and hotel or resort WiFi. Run them from a cloud controller or on premises, and monitor and control every device in one place.'),
        p('Guest WiFi supports voucher cards. Ask us which model fits your distance and capacity.')],
      specs: [['Best for', 'Long-range PTP/PTMP, hospitality WiFi'], ['Controller', 'Cloud or on-premises, free'], ['Guest access', 'Voucher cards, guest WiFi'], ['Monitoring', 'Monitoring and control from the controller']],
    },
    {
      name: '5 GHz AC radio, 20 dBi', slug: 'ligowave-5ghz-ac-20dbi', brand: 'LigoWave', image: img.hotspot,
      summary: 'PTP up to 10 km, PTMP up to 7 km and hotspot mode. 500+ Mbps.',
      description: [p('A 5 GHz AC radio with a 20 dBi antenna. Use it as a point-to-point link, a point-to-multipoint access point or a hotspot. A cloud-based controller lets you monitor and control it from anywhere.'),
        p('Hotspot mode supports voucher cards and free guest access.')],
      specs: [['Radio', '5 GHz AC'], ['Antenna gain', '20 dBi'], ['Range', 'PTP 10 km, PTMP 7 km'], ['Throughput', '500+ Mbps'], ['Management', 'Cloud-based controller']],
    },
    {
      name: 'C5X radio with 25 dBi antenna', slug: 'mimosa-c5x-25dbi', brand: 'Mimosa', image: img.mimosa,
      summary: 'A modular 5 GHz radio. PTP up to 15 km, 600+ Mbps.',
      description: [p('The Mimosa C5X is a modular 5 GHz radio. Pair it with a 25 dBi antenna for point-to-point links up to 15 km with 600+ Mbps of throughput.')],
      specs: [['Band', '5 GHz'], ['Antenna gain', '25 dBi'], ['Range', 'PTP up to 15 km'], ['Throughput', '600+ Mbps']],
    },
  ];
  let so = 0;
  for (const pr of products) {
    await create(strapi, 'api::product.product', {
      name: pr.name, slug: pr.slug, summary: pr.summary, description: pr.description,
      images: [pr.image], category: cat.documentId, brand: brands[pr.brand].documentId, featured: true, sortOrder: so++,
      specs: pr.specs.map(([label, value]) => ({ label, value })),
    });
  }

  const services = [
    ['Mobile apps', 'Android and iOS apps, from idea to store release.', 'mobile', 'मोबाइल एप', 'आइडियादेखि स्टोर रिलिजसम्म एन्ड्रोइड र आईओएस एप।'],
    ['Web applications', 'Fast, secure websites and web systems for your team.', 'web', 'वेब एप्लिकेसन', 'तपाईंको टोलीका लागि छिटो र सुरक्षित वेबसाइट र वेब प्रणाली।'],
    ['Custom software', 'Tools built around how your business actually works.', 'code', 'कस्टम सफ्टवेयर', 'तपाईंको व्यवसाय वास्तवमै जसरी चल्छ, त्यही अनुसार बनाइएका उपकरण।'],
    ['Network integration', 'Plan, supply and set up your wireless network.', 'network', 'नेटवर्क इन्टिग्रेसन', 'तपाईंको वायरलेस नेटवर्कको योजना, आपूर्ति र जडान।'],
  ];
  so = 0;
  for (const [title, summary, icon, neTitle, neSummary] of services) {
    await create(strapi, 'api::service.service', { title, summary, icon, sortOrder: so++ }, { title: neTitle, summary: neSummary });
  }

  await create(strapi, 'api::project.project', {
    title: 'Remote-site wireless link', slug: 'remote-site-wireless-link', type: 'network', featured: true, sortOrder: 0,
    summary: 'A wireless link built to bring connectivity to a remote mountain site.',
    problem: 'A remote mountain site had no dependable data connection.',
    solution: 'We installed a long-range wireless link with a dish antenna on site.',
    result: 'The site is connected over a wireless link.',
    cover: img.site, gallery: [img.tower],
  });
  await create(strapi, 'api::project.project', {
    title: 'Mountain tower link', slug: 'mountain-tower-link', type: 'network', featured: true, sortOrder: 1,
    summary: 'Long-range backhaul on a steel tower in the Himalayan region.',
    problem: 'Distant sites needed a link across mountain terrain.',
    solution: 'We mounted dish antennas on a steel tower to carry the link.',
    result: 'Distant sites are joined by a long-range backhaul.',
    cover: img.tower, gallery: [img.site],
  });

  const gallery: [number, string][] = [
    [img.tower, 'Dish antennas on a steel tower'], [img.site, 'Dish antenna at a remote mountain camp'],
    [img.mimosa, 'Mimosa C5X radio with dish antenna'], [img.hotspot, 'LigoWave 5 GHz AC radio'], [img.cloud, 'LigoWave cloud-managed radios'],
  ];
  so = 0;
  for (const [image, caption] of gallery) {
    await create(strapi, 'api::gallery-item.gallery-item', { image, caption, group: 'installations', sortOrder: so++ });
  }

  const today = new Date().toISOString().slice(0, 10);
  await create(strapi, 'api::privacy-page.privacy-page', { title: 'Privacy Policy', body: PRIVACY, lastUpdated: today }, { title: 'गोपनीयता नीति' });
  await create(strapi, 'api::terms-page.terms-page', { title: 'Terms', body: TERMS, lastUpdated: today }, { title: 'सर्तहरू' });
}
