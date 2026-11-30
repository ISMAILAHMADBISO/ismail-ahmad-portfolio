import fs from 'node:fs';
import path from 'node:path';

interface VercelRequest {
  method?: string;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  send: (body: Buffer) => void;
  redirect: (statusOrUrl: number | string, url?: string) => void;
}

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const cvPath = path.resolve(process.cwd(), 'public/assets/aistudio/Ismail_Ahmad_CV_f6a0cd07.pdf');
  if (fs.existsSync(cvPath)) {
    const fileBuffer = fs.readFileSync(cvPath);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Ismail_Ahmad_CV.pdf"');
    res.status(200).send(fileBuffer);
    return;
  }

  res.redirect(302, '/assets/aistudio/Ismail_Ahmad_CV_f6a0cd07.pdf');
}
