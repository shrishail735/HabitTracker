import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';

export class AuthController {
  static async register(req: Request, res: Response) {
     try {
    const { name, email, password } = req.body;
    const result = await AuthService.register(name, email, password); 
    res.json(result);

  } catch (err: any) {
    console.error("Login error:", err);

    const status = err.status || 500;
    const message = err.message || "Something went wrong";

    res.status(status).json({ error: message });
  }
  }

  static async login(req: Request, res: Response) {
     try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password); 
    res.json(result);

  } catch (err: any) {
    console.error("Login error:", err);

    const status = err.status || 500;
    const message = err.message || "Something went wrong";

    res.status(status).json({ error: message });
  }
  }

  static async me(req: any, res: Response) {
    console.log("me req userId", req);
    const user = await AuthService.getMe(req.userId);
    console.log("me user", user);
    res.json(user);
  }
}
