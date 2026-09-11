import type { Core } from '@strapi/strapi';

const API_ROLE_LABELS: Record<string, { name: string; description: string }> = {
  public: {
    name: 'Publik',
    description:
      'Izin API untuk pengunjung tanpa autentikasi. Digunakan frontend untuk membaca konten publik.',
  },
  authenticated: {
    name: 'Terautentikasi',
    description:
      'Izin API untuk pengguna terautentikasi via JWT. Tidak dipakai situs marketing EDZero saat ini.',
  },
};

/** Perbarui label peran users-permissions agar konsisten dengan antarmuka Indonesia. */
export async function localizeApiRoles(strapi: Core.Strapi) {
  const roleQuery = strapi.db.query('plugin::users-permissions.role');

  for (const [type, labels] of Object.entries(API_ROLE_LABELS)) {
    const role = await roleQuery.findOne({ where: { type } });
    if (!role) {
      continue;
    }

    if (role.name === labels.name && role.description === labels.description) {
      continue;
    }

    await roleQuery.update({
      where: { id: role.id },
      data: labels,
    });
  }
}
