import { Request, Response } from "express";

export type T = {
    goHome: (req: Request, res: Response) => void;
    getLogin: (req: Request, res: Response) => void;
    getSignup: (req: Request, res: Response) => void;
};