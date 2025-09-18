import express from 'express';
import bodyParser from 'body-parser';
import bookingRoutes from './routes/bookingRoutes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/api/bookings', bookingRoutes);

app.listen(PORT, () => {
    console.log(`Booking service is running on port ${PORT}`);
});

export default app;