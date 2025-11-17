import Fastify from 'fastify';
import cors from '@fastify/cors';
import * as fs from 'fs';
import * as path from 'path';

const fastify = Fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});

/**
 * Interface for MFE configuration
 */
interface MFEConfig {
  name: string;
  url: string;
  route: string;
  displayName: string;
  exposedModule?: string;
}

/**
 * Interface for manifest response
 */
interface ManifestResponse {
  mfes: MFEConfig[];
}

/**
 * Register CORS plugin
 */
fastify.register(cors, {
  origin: '*', // Allow all origins for POC
  credentials: true,
});

/**
 * Health check endpoint
 */
fastify.get('/health', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

/**
 * Get list of all MFEs
 */
fastify.get('/api/mfes', async (request, reply) => {
  try {
    const manifestPath = path.join(__dirname, '../manifests/develop.json');
    const manifestData = fs.readFileSync(manifestPath, 'utf-8');
    const manifest: ManifestResponse = JSON.parse(manifestData);

    return {
      count: manifest.mfes.length,
      mfes: manifest.mfes.map((mfe) => ({
        name: mfe.name,
        displayName: mfe.displayName,
        route: mfe.route,
        url: mfe.url,
      })),
    };
  } catch (error: any) {
    fastify.log.error('Failed to load MFE list:', error);
    reply.code(500).send({
      error: 'Failed to load MFE list',
      message: error.message,
    });
  }
});

/**
 * Get manifest for a specific environment
 */
fastify.get<{
  Params: { env: string };
}>('/api/manifest/:env', async (request, reply) => {
  const { env } = request.params;

  fastify.log.info(`Fetching manifest for environment: ${env}`);

  try {
    // Load manifest file for the environment
    const manifestPath = path.join(__dirname, `../manifests/${env}.json`);

    if (!fs.existsSync(manifestPath)) {
      fastify.log.warn(`Manifest not found for environment: ${env}`);
      reply.code(404).send({
        error: 'Manifest not found',
        message: `No manifest configured for environment: ${env}`,
        availableEnvironments: ['develop'],
      });
      return;
    }

    const manifestData = fs.readFileSync(manifestPath, 'utf-8');
    const manifest: ManifestResponse = JSON.parse(manifestData);

    fastify.log.info(`Manifest loaded successfully for ${env}:`, {
      mfeCount: manifest.mfes.length,
      mfes: manifest.mfes.map((m) => m.name),
    });

    return manifest;
  } catch (error: any) {
    fastify.log.error('Failed to load manifest:', error);
    reply.code(500).send({
      error: 'Failed to load manifest',
      message: error.message,
    });
  }
});

/**
 * Get manifest for a specific MFE
 */
fastify.get<{
  Params: { name: string };
}>('/api/mfe/:name', async (request, reply) => {
  const { name } = request.params;

  try {
    const manifestPath = path.join(__dirname, '../manifests/develop.json');
    const manifestData = fs.readFileSync(manifestPath, 'utf-8');
    const manifest: ManifestResponse = JSON.parse(manifestData);

    const mfe = manifest.mfes.find((m) => m.name === name);

    if (!mfe) {
      reply.code(404).send({
        error: 'MFE not found',
        message: `No MFE found with name: ${name}`,
        availableMFEs: manifest.mfes.map((m) => m.name),
      });
      return;
    }

    return mfe;
  } catch (error: any) {
    fastify.log.error('Failed to load MFE configuration:', error);
    reply.code(500).send({
      error: 'Failed to load MFE configuration',
      message: error.message,
    });
  }
});

/**
 * Start the server
 */
const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
    const host = process.env.HOST || '0.0.0.0';

    await fastify.listen({ port, host });

    fastify.log.info(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🚀 Manifest Service Running                                ║
║                                                              ║
║   📍 URL:      http://localhost:${port}                      ║
║   📊 Health:   http://localhost:${port}/health               ║
║   📦 MFEs:     http://localhost:${port}/api/mfes             ║
║   📋 Manifest: http://localhost:${port}/api/manifest/develop ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
