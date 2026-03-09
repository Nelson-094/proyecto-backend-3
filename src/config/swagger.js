import swaggerJsdoc from 'swagger-jsdoc';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const swaggerOptions = {
    definition: {
        openapi: '3.0.1',
        info: {
            title: 'Proyecto Backend 3 - API',
            description: 'Documentación de la API del Proyecto Backend 3 - Adoptme',
            version: '1.0.0'
        }
    },
    apis: [join(__dirname, '../docs/**/*.yaml')]
};

export const swaggerSpecs = swaggerJsdoc(swaggerOptions);
