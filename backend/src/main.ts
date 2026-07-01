import express from 'express';
import cors from 'cors';
import { Container } from './infrastructure/di/container';
import { authMiddleware } from './interfaces/middleware/authMiddleware';

async function createApp() {
  const container = new Container();

  const client = await container.pool.connect();
  await client.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      bio TEXT,
      avatar TEXT,
      cover_photo TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS posts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      image_url TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS comments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      content TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS reactions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      type VARCHAR(10) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW(),
      UNIQUE(post_id, user_id)
    );
    CREATE TABLE IF NOT EXISTS friend_requests (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
      receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
      status VARCHAR(10) NOT NULL DEFAULT 'PENDING',
      created_at TIMESTAMP DEFAULT NOW()
    );
    CREATE TABLE IF NOT EXISTS notifications (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID REFERENCES users(id) ON DELETE CASCADE,
      message TEXT NOT NULL,
      read BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  client.release();

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/auth/register', container.authController.register);
  app.post('/api/auth/login', container.authController.login);

  app.get('/api/users/search', authMiddleware, container.userController.search);
  app.get('/api/users/:id', authMiddleware, container.userController.getById);
  app.put('/api/users/profile', authMiddleware, container.userController.updateProfile);

  app.post('/api/posts', authMiddleware, container.postController.create);
  app.get('/api/posts/feed', authMiddleware, container.postController.getFeed);
  app.get('/api/posts/user/:userId', authMiddleware, container.postController.getUserPosts);
  app.delete('/api/posts/:id', authMiddleware, container.postController.delete);

  app.post('/api/comments', authMiddleware, container.commentController.create);
  app.get('/api/comments/:postId', authMiddleware, container.commentController.getByPostId);
  app.delete('/api/comments/:id', authMiddleware, container.commentController.delete);

  app.post('/api/reactions/toggle', authMiddleware, container.reactionController.toggle);
  app.get('/api/reactions/:postId', authMiddleware, container.reactionController.getByPostId);

  app.post('/api/friends/request', authMiddleware, container.friendController.sendRequest);
  app.put('/api/friends/accept/:id', authMiddleware, container.friendController.acceptRequest);
  app.put('/api/friends/reject/:id', authMiddleware, container.friendController.rejectRequest);
  app.get('/api/friends', authMiddleware, container.friendController.getFriends);
  app.get('/api/friends/requests', authMiddleware, container.friendController.getRequests);

  app.get('/api/notifications', authMiddleware, container.notificationController.getByUserId);
  app.put('/api/notifications/:id/read', authMiddleware, container.notificationController.markAsRead);

  return app;
}

createApp().then(app => {
  const PORT = 3012;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
