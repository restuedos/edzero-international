'use strict';

const CONTACT_CREATE_ACTION = 'api::contact-inquiries.contact-inquiry.create';

/**
 * Revoke public create permission on contact inquiries.
 * Submissions must go through the authenticated Next.js server action.
 */
module.exports = {
  async up(knex) {
    const hasPermissions = await knex.schema.hasTable('up_permissions');
    const hasRoles = await knex.schema.hasTable('up_roles');
    const hasLink = await knex.schema.hasTable('up_permissions_role_lnk');

    if (!hasPermissions || !hasRoles || !hasLink) {
      return;
    }

    const publicRole = await knex('up_roles').where({ type: 'public' }).first();

    if (!publicRole) {
      return;
    }

    const permissions = await knex('up_permissions')
      .where({ action: CONTACT_CREATE_ACTION })
      .select('id');

    const permissionIds = permissions.map((permission) => permission.id);

    if (!permissionIds.length) {
      return;
    }

    await knex('up_permissions_role_lnk')
      .whereIn('permission_id', permissionIds)
      .where({ role_id: publicRole.id })
      .del();
  },

  async down(knex) {
    const hasPermissions = await knex.schema.hasTable('up_permissions');
    const hasRoles = await knex.schema.hasTable('up_roles');
    const hasLink = await knex.schema.hasTable('up_permissions_role_lnk');

    if (!hasPermissions || !hasRoles || !hasLink) {
      return;
    }

    const publicRole = await knex('up_roles').where({ type: 'public' }).first();
    const permission = await knex('up_permissions')
      .where({ action: CONTACT_CREATE_ACTION })
      .first();

    if (!publicRole || !permission) {
      return;
    }

    const existing = await knex('up_permissions_role_lnk')
      .where({
        permission_id: permission.id,
        role_id: publicRole.id,
      })
      .first();

    if (!existing) {
      await knex('up_permissions_role_lnk').insert({
        permission_id: permission.id,
        role_id: publicRole.id,
      });
    }
  },
};
