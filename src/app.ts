import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { healthRouter } from './routes/health.routes.js';
import { clientsRouter } from './modules/clients/clients.routes.js';
import { inventoryRouter } from './modules/inventory/inventory.routes.js';
import { ordersRouter } from './modules/orders/orders.routes.js';
import { productsRouter } from './modules/products/products.routes.js';

export const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.use('/health', healthRouter);
app.use('/clients', clientsRouter);
app.use('/inventory', inventoryRouter);
app.use('/orders', ordersRouter);
app.use('/products', productsRouter);
