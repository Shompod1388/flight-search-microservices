import express from 'express';
import bodyParser from 'body-parser';
import flightRoutes from './routes/flightRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/api/flights', flightRoutes);

app.listen(PORT, () => {
    console.log(`Flight service is running on port ${PORT}`);
});

export default app;