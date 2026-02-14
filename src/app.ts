import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import { connectDB } from './plugins/mongodb';
import { authRoutes } from './modules/auth/auth.routes';
import { draftRoutes } from './modules/drafts/drafts.routes';

export async function buildApp() {
    const app = Fastify();

    await connectDB();

    app.register(cors, { origin: true });
    app.register(jwt, { secret: process.env.JWT_SECRET! });

    app.decorate(
        'authenticate',
        async (request: any) => {
            await request.jwtVerify();
        }
    );

    app.register(authRoutes, { prefix: '/auth' });
    app.register(draftRoutes);

    app.get('/health', async () => ({ ok: true }));

    return app;
}
