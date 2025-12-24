// lib/fileUpload.ts
import fs from "fs";
import path from "path";
import { IncomingForm } from "formidable";

export const uploadFile = async (folder: string, req: Request) => {
  const uploadPath = path.join(process.cwd(), "uploads", folder);

  // Ensure folder exists
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  const form = new IncomingForm({ uploadDir: uploadPath, keepExtensions: true, maxFileSize: 50 * 1024 * 1024 });

  return new Promise<{ fields: any; files: any }>((resolve, reject) => {
    form.parse(req as any, (err: any, fields: any, files: any) => {
      if (err) return reject(err);
      resolve({ fields, files });
    });
  });
};
