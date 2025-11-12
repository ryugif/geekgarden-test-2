import express, { NextFunction, Request, Response } from 'express';

export type Todo = {
  id: number;
  title: string;
  status: "pending" | "done";
};

export const data: Todo[] = [];

const app = express()
const port = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next()
})

app.get('/todos', (req: Request, res: Response) => {
  let items = data;
  const status = req.query.status as string | undefined;
  if (status) {
    if (status !== "pending" && status !== "done") {
      return res.status(400).json({ success: false, data: [], message: 'Invalid status value. Must be either "pending" or "done"' });
    }
    items = items.filter(todo => todo.status === status);
  }

  res.json({ success: true, data: items, message: 'Successfully retrieved todos' })
});
app.get('/todos/:id', (req: Request, res: Response) => {
  const id = req.params.id;

  const findTodo = data.find(todo => todo.id === Number(id));
  if (!findTodo) return res.status(404).json({ success: false, data, message: 'Todo not found' },)

  res.json({ success: true, data: findTodo, message: 'Successfully retrieved todo' })
})
app.post('/todos', (req: Request, res: Response) => {
  const { body } = req;
  if (!body || !body.title || !body.status) return res.json({ success: false, data, message: 'Missing required fields: title and status' })
  if (body.status !== "pending" && body.status !== "done") return res.status(400).json({ success: false, data, message: 'Invalid status value. Must be either "pending" or "done"' })

  data.push({
    id: (data[data.length - 1]?.id || 0) + 1,
    title: body.title,
    status: body.status
  })
  return res.json({ success: true, data, message: 'Successfully create todo' });
})
app.patch('/todos/:id', (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ success: false, data, message: 'Missing id parameter' })

  const { body } = req;
  if (!body) return res.json({ success: false, data, message: 'Missing request body' })
  if (body.status && body.status !== "pending" && body.status !== "done") return res.status(400).json({ success: false, data, message: 'Invalid status value. Must be either "pending" or "done"' })

  const findTodo = data.find(todo => todo.id === Number(id));
  if (!findTodo) return res.status(404).json({ success: false, data, message: 'Todo not found' });

  if (body.title) findTodo.title = body.title;
  if (body.status) findTodo.status = body.status;

  return res.json({ success: true, data, message: `Successfully update todo with id ${id}` });
})
app.delete('/todos/:id', (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id) return res.status(400).json({ success: false, data, message: 'Missing id parameter' })

  const findTodoIndex = data.findIndex(todo => todo.id === Number(id));
  if (findTodoIndex === -1) return res.status(404).json({ success: false, data, message: 'Todo not found' });
  data.splice(findTodoIndex, 1);

  return res.json({ success: true, data, message: `Successfully delete todo with id ${id}` });
})

// Test route to trigger error handler (for testing purposes)
app.get('/test-error', (req: Request, res: Response, next: NextFunction) => {
  const error: any = new Error('Test error message');
  error.statusCode = 418; // I'm a teapot
  next(error);
})

app.get('/test-error-default', (req: Request, res: Response, next: NextFunction) => {
  next(new Error('Error without status code'));
})

app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, data, message: 'Route not found' });
})

// Global error handler (must be after all routes)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);

  const statusCode = (err as any).statusCode || 500;
  const message = err.message || 'Something went wrong!';

  res.status(statusCode).json({
    status: 'error',
    message: message,
    data: [],
  });
});

// Export the app for testing
export default app;

// Only start the server if this file is run directly (not imported)
if (require.main === module) {
  app.listen(port, () => {
    console.log(`App listening on port ${port}`)
  })
}