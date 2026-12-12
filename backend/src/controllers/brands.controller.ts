import type { Request, Response } from "express";
import Brand from "../models/Brand.ts";

export class BrandController {
  public async getBrands(req: Request, res: Response) {
    try {
      const page = Number(req.query.page ?? 1);
      const limit = Number(req.query.limit ?? 10);
      const offset = (page - 1) * limit;

      if (!Number.isSafeInteger(offset)) {
        return res.status(400).json({ message: "invalid pagination" });
      }

      const total = await Brand.count();
      const brands = await Brand.findAll({
        attributes: ["id", "name", "description"],
        order: [["id", "ASC"]],
        limit,
        offset,
      });

      return res.status(200).json({
        brands,
        page,
        limit,
        total,
        totalPages: total === 0 ? 0 : Math.ceil(total / limit),
      });
    } catch (error) {
      return res.status(500).json({ message: "internal server error" });
    }
  }

  public async createBrand(req: Request, res: Response) {
    try {
      const name = (req.body.name as string).trim();
      const description = (req.body.description as string).trim();
      const brand = await Brand.create({ name, description });

      return res.status(201).json({
        id: brand.id,
        name: brand.name,
        description: brand.description,
      });
    } catch (error) {
      return res.status(500).json({ message: "internal server error" });
    }
  }
}
