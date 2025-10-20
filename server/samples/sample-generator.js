import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Generate sample images with text for OCR testing
 * This script creates simple sample documents that can be used to test the OCR functionality
 */

const samples = [
  {
    name: 'invoice-sample.png',
    text: 'INVOICE\n\nInvoice #: 12345\nDate: 2024-01-15\n\nBill To:\nJohn Doe\n123 Main St\n\nAmount Due: $1,250.00',
    width: 800,
    height: 600
  },
  {
    name: 'receipt-sample.png',
    text: 'RECEIPT\n\nStore Name\nThank you for your purchase!\n\nItem 1: $10.00\nItem 2: $15.00\nTax: $2.50\nTotal: $27.50',
    width: 600,
    height: 800
  },
  {
    name: 'business-card.png',
    text: 'JOHN DOE\nSenior Developer\n\njohn.doe@email.com\n+1 (555) 123-4567\nwww.johndoe.com',
    width: 600,
    height: 400
  }
];

async function generateSample(sample) {
  const svg = `
    <svg width="${sample.width}" height="${sample.height}">
      <rect width="100%" height="100%" fill="white"/>
      <text x="50" y="60" font-family="Arial" font-size="24" fill="black">
        ${sample.text.split('\n').map((line, i) =>
          `<tspan x="50" dy="${i === 0 ? 0 : 40}">${line}</tspan>`
        ).join('')}
      </text>
    </svg>
  `;

  try {
    await sharp(Buffer.from(svg))
      .png()
      .toFile(join(__dirname, sample.name));
    console.log(`Generated: ${sample.name}`);
  } catch (error) {
    console.error(`Error generating ${sample.name}:`, error);
  }
}

async function generateAllSamples() {
  console.log('Generating sample documents...');
  for (const sample of samples) {
    await generateSample(sample);
  }
  console.log('All samples generated successfully!');
}

generateAllSamples();
