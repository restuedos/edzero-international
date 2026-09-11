import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => {
  const useS3 = Boolean(env('AWS_ENDPOINT'));

  if (!useS3) {
    return {};
  }

  const bucket = env('AWS_BUCKET', 'edzero-lpk');
  const publicBase = env('AWS_PUBLIC_URL', env('AWS_ENDPOINT', 'http://localhost:9000')).replace(
    /\/+$/,
    '',
  );

  return {
    upload: {
      config: {
        provider: 'aws-s3',
        providerOptions: {
          // URL yang bisa diakses browser (bukan hostname internal Docker "minio")
          baseUrl: `${publicBase}/${bucket}`,
          s3Options: {
            credentials: {
              accessKeyId: env('AWS_ACCESS_KEY_ID'),
              secretAccessKey: env('AWS_SECRET_ACCESS_KEY'),
            },
            region: env('AWS_REGION', 'auto'),
            endpoint: env('AWS_ENDPOINT'),
            forcePathStyle: env.bool('AWS_FORCE_PATH_STYLE', true),
            params: {
              ACL: 'public-read',
              Bucket: bucket,
            },
          },
          params: {
            ACL: 'public-read',
            Bucket: bucket,
          },
        },
        actionOptions: {
          upload: {},
          uploadStream: {},
          delete: {},
        },
      },
    },
  };
};

export default config;
