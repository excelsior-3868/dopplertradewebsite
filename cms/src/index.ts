import type { Core } from '@strapi/strapi';
import fs from 'node:fs';
import path from 'node:path';
import { seed } from './seed';
import { importGallery } from './gallery-import';
import { importProducts } from './product-import';

const PUBLIC_READ = [
  'product', 'category', 'brand', 'service', 'project',
  'testimonial', 'gallery-item', 'site-setting', 'privacy-page', 'terms-page',
];

async function ensureLocale(strapi: Core.Strapi, code: string, name: string) {
  const svc = strapi.plugin('i18n').service('locales');
  const existing = await svc.findByCode(code);
  if (!existing) await svc.create({ code, name, isDefault: false });
}

async function ensurePublicPermissions(strapi: Core.Strapi) {
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
  if (!role) return;
  const wanted: string[] = [];
  for (const n of PUBLIC_READ) {
    wanted.push(`api::${n}.${n}.find`, `api::${n}.${n}.findOne`);
  }
  // The website form posts inquiries; nothing else on that type is public.
  wanted.push('api::inquiry.inquiry.create');
  for (const action of wanted) {
    const found = await strapi.db.query('plugin::users-permissions.permission').findOne({ where: { action, role: role.id } });
    if (!found) await strapi.db.query('plugin::users-permissions.permission').create({ data: { action, role: role.id } });
  }
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await ensureLocale(strapi, 'ne', 'Nepali (ne)');
    await ensurePublicPermissions(strapi);

    await importGallery(strapi, process.cwd()).catch((e: Error) => strapi.log.error(`Gallery import failed: ${e.message}`));

    await importProducts(strapi).catch((e: Error) => strapi.log.error(`Product import failed: ${e.message}`));

    const dir = path.join(process.cwd(), 'seed-images');
    if (fs.existsSync(dir)) {
      const first = await strapi.documents('api::site-setting.site-setting').findFirst();
      if (!first) {
        strapi.log.info('Seeding Doppler Trade starter content...');
        await seed(strapi, dir);
        strapi.log.info('Seed finished.');
      }
    }
  },
};
