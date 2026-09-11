'use strict';

const {
  ROLE_CODES,
  PUBLIC_CONTENT_TYPES,
  PUBLIC_CREATE_ONLY_TYPES,
  CONTACT_INQUIRY_SUBJECT,
  EDZERO_CONTENT_SUBJECTS,
  EDZERO_ADMIN_EXTRA_PERMISSIONS,
  UPLOAD_PERMISSIONS,
  CONTENT_TYPE_BUILDER_PERMISSIONS,
} = require('./constants');

const { getLocaleCodes } = require('./locales');

const SUPPLEMENTAL_ACTIONS = [
  'plugin::content-manager.explorer.publish',
  'plugin::content-manager.explorer.delete',
];

function getEdzeroContentPermissions(strapi) {
  const permissionService = strapi.admin.services.permission;
  const contentTypeService = strapi.admin.services['content-type'];

  const allActions = permissionService.actionProvider.values();
  const contentTypesActions = allActions.filter((action) => action.section === 'contentTypes');

  const nested = contentTypeService
    .getPermissionsWithNestedFields(contentTypesActions, {
      restrictedSubjects: ['plugin::users-permissions.user'],
    })
    .filter((permission) =>
      permission.subject ? EDZERO_CONTENT_SUBJECTS.includes(permission.subject) : false,
    );

  const supplemental = [];

  for (const subject of EDZERO_CONTENT_SUBJECTS) {
    for (const action of SUPPLEMENTAL_ACTIONS) {
      const exists = nested.some((p) => p.action === action && p.subject === subject);
      if (!exists) {
        supplemental.push({
          action,
          subject,
          properties: { locales: getLocaleCodes() },
        });
      }
    }
  }

  return withLocaleProperties([...nested, ...supplemental]);
}

function withLocaleProperties(permissions) {
  return permissions.map((permission) => {
    if (!permission.subject || !EDZERO_CONTENT_SUBJECTS.includes(permission.subject)) {
      return permission;
    }

    const properties = { ...(permission.properties ?? {}) };
    properties.locales = getLocaleCodes();

    return { ...permission, properties };
  });
}

function getContentAdminPermissions(strapi) {
  return [...getEdzeroContentPermissions(strapi), ...EDZERO_ADMIN_EXTRA_PERMISSIONS, ...UPLOAD_PERMISSIONS];
}

function getDeveloperPermissions(strapi) {
  return [
    ...getEdzeroContentPermissions(strapi),
    ...EDZERO_ADMIN_EXTRA_PERMISSIONS,
    ...UPLOAD_PERMISSIONS,
    ...CONTENT_TYPE_BUILDER_PERMISSIONS,
  ];
}

async function ensureRole(strapi, { name, code, description, permissions }) {
  const roleService = strapi.admin.services.role;
  const existing = await roleService.findOne({ code });

  if (existing) {
    await roleService.assignPermissions(existing.id, permissions);
    return 'synced';
  }

  const role = await roleService.create({ name, code, description });
  await roleService.assignPermissions(role.id, permissions);
  return 'created';
}

async function ensurePublicPermission(strapi, publicRoleId, uid, action) {
  const permission = await strapi.query('plugin::users-permissions.permission').findOne({
    where: {
      role: publicRoleId,
      action: `${uid}.${action}`,
    },
  });

  if (!permission) {
    await strapi.query('plugin::users-permissions.permission').create({
      data: {
        action: `${uid}.${action}`,
        role: publicRoleId,
      },
    });
    return 1;
  }

  return 0;
}

async function revokePublicPermission(strapi, publicRoleId, uid, action) {
  const permission = await strapi.query('plugin::users-permissions.permission').findOne({
    where: {
      role: publicRoleId,
      action: `${uid}.${action}`,
    },
  });

  if (permission) {
    await strapi.query('plugin::users-permissions.permission').delete({
      where: { id: permission.id },
    });
    return 1;
  }

  return 0;
}

async function configurePublicPermissions(strapi) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!publicRole) return 0;

  let created = 0;

  for (const uid of PUBLIC_CONTENT_TYPES) {
    for (const action of ['find', 'findOne']) {
      created += await ensurePublicPermission(strapi, publicRole.id, uid, action);
    }
  }

  for (const uid of PUBLIC_CREATE_ONLY_TYPES) {
    created += await ensurePublicPermission(strapi, publicRole.id, uid, 'create');
  }

  created -= await revokePublicPermission(
    strapi,
    publicRole.id,
    CONTACT_INQUIRY_SUBJECT,
    'create',
  );

  return created;
}

async function ensureEdzeroAdminRoles(strapi) {
  const contentAdmin = await ensureRole(strapi, {
    name: 'Content Admin',
    code: ROLE_CODES.CONTENT_ADMIN,
    description:
      'Mengelola konten EDZero (program, artikel, tim, mitra, testimoni, banner, gallery, pengaturan situs).',
    permissions: getContentAdminPermissions(strapi),
  });

  const developer = await ensureRole(strapi, {
    name: 'Developer',
    code: ROLE_CODES.DEVELOPER,
    description:
      'Mengelola konten EDZero dan Content-Type Builder untuk pengembangan skema konten.',
    permissions: getDeveloperPermissions(strapi),
  });

  return {
    contentAdmin,
    developer,
  };
}

module.exports = {
  configurePublicPermissions,
  ensureEdzeroAdminRoles,
};
