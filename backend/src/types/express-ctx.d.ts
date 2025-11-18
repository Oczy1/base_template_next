

export { };

declare global {
  namespace Express {
    interface Request {
      ctx?: {
        userId: number;
        email?: string;
        token?: string;
      };
    }
  }
}
