import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import type { Request, Response } from 'express';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const app = express();
const PORT = +(process.env.PORT ?? 3000);

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My API Documentation',
      version: '1.0.0',
      description: 'API documentation for user and post endpoints',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: 'Development server',
      },
    ],
  },
  apis: ['./src/server.ts'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'"],
        "style-src": ["'self'"],
        "img-src": ["'self'"],
      },
    },
  }),
);
app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Fetch external API (e.g., JSONPlaceholder)
export async function fetchExternalData(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('External API failed');
  return res.json();
}

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get list of users
 *     description: Fetches users from external API and returns processed user data
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Successful response with user data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       name:
 *                         type: string
 *                         example: "John Doe"
 *                       email:
 *                         type: string
 *                         example: "john@example.com"
 *                 count:
 *                   type: integer
 *                   example: 10
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "External API failed"
 */
app.get('/api/users', async (req: Request, res: Response) => {
  try {
    const users = await fetchExternalData('https://jsonplaceholder.typicode.com/users');
    const processed = users.map((u: any) => ({ id: u.id, name: u.name, email: u.email }));  // Your logic
    res.json({ data: processed, count: processed.length });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: Get list of posts
 *     description: Fetches posts from external API and returns the first 10 posts
 *     tags: [Posts]
 *     responses:
 *       200:
 *         description: Successful response with post data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       userId:
 *                         type: integer
 *                         example: 1
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       title:
 *                         type: string
 *                         example: "Sample post title"
 *                       body:
 *                         type: string
 *                         example: "Sample post content"
 *                 total:
 *                   type: integer
 *                   example: 100
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "External API failed"
 */
app.get('/api/posts', async (req: Request, res: Response) => {
  try {
    const posts = await fetchExternalData('https://jsonplaceholder.typicode.com/posts');
    res.json({ data: posts.slice(0, 10), total: posts.length });  // Limit results
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/api-docs`);
  console.log(`Test endpoints: /api/users, /api/posts`);
});

export default app;
