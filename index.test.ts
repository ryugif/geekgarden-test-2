import request from 'supertest';
import app, { data } from './index';

beforeEach(() => {
    // Reset data before each test
    data.length = 0;
});

describe('GET /todos', () => {
    it('should return empty array when no todos exist', async () => {
        const response = await request(app).get('/todos');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            success: true,
            data: [],
            message: 'Successfully retrieved todos'
        });
    });

    it('should return all todos', async () => {
        data.push(
            { id: 1, title: 'Test Todo 1', status: 'pending' },
            { id: 2, title: 'Test Todo 2', status: 'done' }
        );

        const response = await request(app).get('/todos');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveLength(2);
    });

    it('should filter todos by pending status', async () => {
        data.push(
            { id: 1, title: 'Test Todo 1', status: 'pending' },
            { id: 2, title: 'Test Todo 2', status: 'done' }
        );

        const response = await request(app).get('/todos?status=pending');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveLength(1);
        expect(response.body.data[0].status).toBe('pending');
    });

    it('should filter todos by done status', async () => {
        data.push(
            { id: 1, title: 'Test Todo 1', status: 'pending' },
            { id: 2, title: 'Test Todo 2', status: 'done' }
        );

        const response = await request(app).get('/todos?status=done');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data).toHaveLength(1);
        expect(response.body.data[0].status).toBe('done');
    });

    it('should return 400 for invalid status filter', async () => {
        const response = await request(app).get('/todos?status=invalid');

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Invalid status value. Must be either "pending" or "done"');
    });
});

describe('GET /todos/:id', () => {
    it('should return a specific todo by id', async () => {
        data.push({ id: 1, title: 'Test Todo', status: 'pending' });

        const response = await request(app).get('/todos/1');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data).toEqual({
            id: 1,
            title: 'Test Todo',
            status: 'pending'
        });
    });

    it('should return 404 when todo not found', async () => {
        const response = await request(app).get('/todos/999');

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Todo not found');
    });
});

describe('POST /todos', () => {
    it('should create a new todo with pending status', async () => {
        const newTodo = {
            title: 'New Todo',
            status: 'pending'
        };

        const response = await request(app)
            .post('/todos')
            .send(newTodo);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe('Successfully create todo');
        expect(response.body.data).toHaveLength(1);
        expect(response.body.data[0]).toMatchObject({
            id: 1,
            title: 'New Todo',
            status: 'pending'
        });
    });

    it('should create a new todo with done status', async () => {
        const newTodo = {
            title: 'Completed Todo',
            status: 'done'
        };

        const response = await request(app)
            .post('/todos')
            .send(newTodo);

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data[0].status).toBe('done');
    });

    it('should auto-increment todo ids', async () => {
        await request(app).post('/todos').send({ title: 'Todo 1', status: 'pending' });
        const response = await request(app).post('/todos').send({ title: 'Todo 2', status: 'pending' });

        expect(response.body.data[1].id).toBe(2);
    });

    it('should return error when title is missing', async () => {
        const response = await request(app)
            .post('/todos')
            .send({ status: 'pending' });

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Missing required fields: title and status');
    });

    it('should return error when status is missing', async () => {
        const response = await request(app)
            .post('/todos')
            .send({ title: 'New Todo' });

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Missing required fields: title and status');
    });

    it('should return error when body is empty', async () => {
        const response = await request(app).post('/todos').send({});

        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Missing required fields: title and status');
    });

    it('should return 400 for invalid status value', async () => {
        const response = await request(app)
            .post('/todos')
            .send({ title: 'New Todo', status: 'invalid' });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Invalid status value. Must be either "pending" or "done"');
    });
});

describe('PATCH /todos/:id', () => {
    it('should update todo title', async () => {
        data.push({ id: 1, title: 'Original Title', status: 'pending' });

        const response = await request(app)
            .patch('/todos/1')
            .send({ title: 'Updated Title' });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe('Successfully update todo with id 1');
        expect(data[0].title).toBe('Updated Title');
    });

    it('should update todo status', async () => {
        data.push({ id: 1, title: 'Test Todo', status: 'pending' });

        const response = await request(app)
            .patch('/todos/1')
            .send({ status: 'done' });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(data[0].status).toBe('done');
    });

    it('should update both title and status', async () => {
        data.push({ id: 1, title: 'Original', status: 'pending' });

        const response = await request(app)
            .patch('/todos/1')
            .send({ title: 'Updated', status: 'done' });

        expect(response.status).toBe(200);
        expect(data[0].title).toBe('Updated');
        expect(data[0].status).toBe('done');
    });

    it('should return 404 when todo not found', async () => {
        const response = await request(app)
            .patch('/todos/999')
            .send({ title: 'Updated' });

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Todo not found');
    });

    it('should return error for invalid status value', async () => {
        data.push({ id: 1, title: 'Test', status: 'pending' });

        const response = await request(app)
            .patch('/todos/1')
            .send({ status: 'invalid' });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Invalid status value. Must be either "pending" or "done"');
    });

    it('should handle empty body gracefully', async () => {
        data.push({ id: 1, title: 'Test', status: 'pending' });

        const response = await request(app)
            .patch('/todos/1')
            .send({});

        // Empty object is truthy, so it updates with no changes
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(data[0].title).toBe('Test');
        expect(data[0].status).toBe('pending');
    });
});

describe('DELETE /todos/:id', () => {
    it('should delete a todo', async () => {
        data.push({ id: 1, title: 'To Delete', status: 'pending' });

        const response = await request(app).delete('/todos/1');

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe('Successfully delete todo with id 1');
        expect(data).toHaveLength(0);
    });

    it('should return 404 when todo not found', async () => {
        const response = await request(app).delete('/todos/999');

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Todo not found');
    });

    it('should delete correct todo when multiple exist', async () => {
        data.push(
            { id: 1, title: 'Todo 1', status: 'pending' },
            { id: 2, title: 'Todo 2', status: 'done' },
            { id: 3, title: 'Todo 3', status: 'pending' }
        );

        await request(app).delete('/todos/2');

        expect(data).toHaveLength(2);
        expect(data.find(t => t.id === 2)).toBeUndefined();
        expect(data.find(t => t.id === 1)).toBeDefined();
        expect(data.find(t => t.id === 3)).toBeDefined();
    });
});

describe('404 Route', () => {
    it('should return 404 for unknown routes', async () => {
        const response = await request(app).get('/unknown-route');

        expect(response.status).toBe(404);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe('Route not found');
    });

    it('should return 404 for POST on unknown routes', async () => {
        const response = await request(app).post('/unknown');

        expect(response.status).toBe(404);
        expect(response.body.message).toBe('Route not found');
    });
});

describe('Global Error Handler', () => {
    it('should handle errors with custom status code', async () => {
        const response = await request(app).get('/test-error');

        expect(response.status).toBe(418);
        expect(response.body).toEqual({
            status: 'error',
            message: 'Test error message',
            data: []
        });
    });

    it('should handle errors with default 500 status code', async () => {
        const response = await request(app).get('/test-error-default');

        expect(response.status).toBe(500);
        expect(response.body).toEqual({
            status: 'error',
            message: 'Error without status code',
            data: []
        });
    });
});
