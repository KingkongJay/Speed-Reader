import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
import JSZip from 'jszip';
import type { FileFormat } from '../types';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

/**
 * Extract text from PDF file
 */
async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    fullText += pageText + '\n\n';
  }

  return fullText;
}

/**
 * Extract text from DOCX file
 */
async function extractTextFromDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

/**
 * Extract text from TXT file
 */
async function extractTextFromTXT(file: File): Promise<string> {
  return await file.text();
}

/**
 * Extract text from EPUB file
 */
async function extractTextFromEPUB(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);

  let fullText = '';

  // Find all HTML/XHTML files in the EPUB
  const htmlFiles = Object.keys(zip.files).filter(
    (filename) =>
      filename.endsWith('.html') ||
      filename.endsWith('.xhtml') ||
      filename.endsWith('.htm')
  );

  // Extract text from each HTML file
  for (const filename of htmlFiles) {
    const file = zip.files[filename];
    const content = await file.async('text');
    const text = extractTextFromHTML(content);
    fullText += text + '\n\n';
  }

  return fullText;
}

/**
 * Extract text from HTML content
 */
function extractTextFromHTML(html: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Remove script and style elements
  const scripts = doc.querySelectorAll('script, style');
  scripts.forEach((el) => el.remove());

  // Get text content
  return doc.body.textContent || '';
}

/**
 * Extract text from HTML file
 */
async function extractTextFromHTMLFile(file: File): Promise<string> {
  const html = await file.text();
  return extractTextFromHTML(html);
}

/**
 * Detect file format from file extension
 */
export function detectFileFormat(file: File): FileFormat | null {
  const extension = file.name.split('.').pop()?.toLowerCase();

  switch (extension) {
    case 'pdf':
      return 'pdf';
    case 'docx':
      return 'docx';
    case 'txt':
      return 'txt';
    case 'epub':
      return 'epub';
    case 'html':
    case 'htm':
      return 'html';
    default:
      return null;
  }
}

/**
 * Extract text from file based on its format
 */
export async function extractTextFromFile(file: File): Promise<string> {
  const format = detectFileFormat(file);

  if (!format) {
    throw new Error(
      `Unsupported file format. Supported formats: PDF, DOCX, TXT, EPUB, HTML`
    );
  }

  try {
    switch (format) {
      case 'pdf':
        return await extractTextFromPDF(file);
      case 'docx':
        return await extractTextFromDOCX(file);
      case 'txt':
        return await extractTextFromTXT(file);
      case 'epub':
        return await extractTextFromEPUB(file);
      case 'html':
        return await extractTextFromHTMLFile(file);
      default:
        throw new Error(`Unsupported format: ${format}`);
    }
  } catch (error) {
    throw new Error(
      `Failed to extract text from ${format.toUpperCase()} file: ${
        error instanceof Error ? error.message : 'Unknown error'
      }`
    );
  }
}

/**
 * Validate file size (max 10MB)
 */
export function validateFileSize(file: File, maxSizeMB: number = 10): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
}

/**
 * Extract text from URL
 */
export async function extractTextFromURL(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    const html = await response.text();
    return extractTextFromHTML(html);
  } catch (error) {
    throw new Error(
      `Failed to fetch text from URL: ${
        error instanceof Error ? error.message : 'Unknown error'
      }`
    );
  }
}
