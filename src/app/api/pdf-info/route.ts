import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'public', 'resume.pdf');
    const fileBuffer = fs.readFileSync(filePath);
    const fileSize = fileBuffer.length;

    // Count PDF pages by finding /Type /Page entries (not /Type /Pages)
    const content = fileBuffer.toString('latin1');
    const pageMatches = content.match(/\/Type\s*\/Page[^s]/g);
    const pageCount = pageMatches ? pageMatches.length : 1;

    return NextResponse.json({
      pageCount: Math.max(pageCount, 1),
      fileSize,
      fileName: 'Muhammad_Ahmed_Resume.pdf',
    });
  } catch {
    // Fallback if file can't be read
    return NextResponse.json({
      pageCount: 1,
      fileSize: 87000,
      fileName: 'Muhammad_Ahmed_Resume.pdf',
    });
  }
}