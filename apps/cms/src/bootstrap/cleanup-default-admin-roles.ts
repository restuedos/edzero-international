import type { Core } from '@strapi/strapi';

const UNUSED_DEFAULT_ADMIN_ROLE_CODES = ['strapi-author', 'strapi-editor'] as const;

/**
 * Hapus peran admin bawaan Strapi (Author, Editor) yang tidak dipakai EDZero.
 * Dilewati jika masih ada pengguna yang ditugaskan ke peran tersebut.
 */
export async function cleanupDefaultAdminRoles(strapi: Core.Strapi) {
  const roleService = strapi.admin.services.role;

  for (const code of UNUSED_DEFAULT_ADMIN_ROLE_CODES) {
    const role = await roleService.findOne({ code });
    if (!role) {
      continue;
    }

    const usersCount = await roleService.getUsersCount(role.id);
    if (usersCount > 0) {
      strapi.log.warn(
        `[admin] Keeping default role "${code}" — assigned to ${usersCount} user(s).`,
      );
      continue;
    }

    await roleService.deleteByIds([role.id]);
    strapi.log.info(`[admin] Removed unused default admin role: ${code}`);
  }
}
