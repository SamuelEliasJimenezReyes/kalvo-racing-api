import { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { User } from '../users/user.model';

export async function authRoutes(app: FastifyInstance) {
    app.post('/login', async (req: any, reply) => {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return reply.code(401).send({ message: 'Invalid credentials' });
        }

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            return reply.code(401).send({ message: 'Invalid credentials' });
        }

        const token = app.jwt.sign({
            id: user._id.toString(),
            role: user.role
        });

        return { token };
    });
}
