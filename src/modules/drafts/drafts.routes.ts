import { FastifyInstance } from 'fastify';
import { Draft } from './draft.model';

export async function draftRoutes(app: FastifyInstance) {

    app.post('/drafts', { preHandler: [app.authenticate] }, async (req: any) => {
        const draft = await Draft.create({
            userId: req.user.id
        });
        return draft;
    });

    app.patch('/drafts/:id', { preHandler: [app.authenticate] }, async (req: any) => {
        const { id } = req.params;
        const { data } = req.body;

        const draft = await Draft.findByIdAndUpdate(
            id,
            {
                data,
                lastUpdatedAt: new Date()
            },
            { new: true }
        );

        return draft;
    });
}
