import { PrismaClient } from '@prisma/client';
import { env } from './env';
import { logger } from './logger';

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prismaOptions: any = {};

if (env.NODE_ENV === 'development') {
  prismaOptions.log = [
    { emit: 'event', level: 'query' },
    { emit: 'stdout', level: 'error' },
    { emit: 'stdout', level: 'info' },
    { emit: 'stdout', level: 'warn' },
  ];
}

export const prisma = global.prisma || new PrismaClient(prismaOptions);

if (env.NODE_ENV === 'development') {
  global.prisma = prisma;
  
  // Need to cast to any to handle the event listener types correctly
  (prisma as any).$on('query', (e: any) => {
    logger.debug(`Query: ${e.query}`);
    logger.debug(`Duration: ${e.duration}ms`);
  });
}

prisma.$connect()
  .then(() => {
    logger.info('Successfully connected to database via Prisma');
  })
  .catch((err) => {
    logger.error('Failed to connect to database', err);
    process.exit(1);
  });
