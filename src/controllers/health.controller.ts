import { Request, Response } from 'express';
import mongoose from 'mongoose';

export const getHealthStatus = async (_req: Request, res: Response) => {
  // Check MongoDB connection state: 1 = connected
  const isDbConnected = mongoose.connection.readyState === 1;

  const healthData = {
    status: isDbConnected ? 'UP' : 'DOWN',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(), // seconds
    services: {
      database: {
        status: isDbConnected ? 'UP' : 'DOWN',
        connectionState: getMongooseStateName(mongoose.connection.readyState)
      }
    }
  };

  const statusCode = isDbConnected ? 200 : 503; // 503 Service Unavailable if DB is down
  return res.status(statusCode).json(healthData);
};

function getMongooseStateName(state: number): string {
  switch (state) {
    case 0: return 'disconnected';
    case 1: return 'connected';
    case 2: return 'connecting';
    case 3: return 'disconnecting';
    default: return 'unknown';
  }
}