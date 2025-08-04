// CSV parsing and encryption utilities for Cashflow Tracker
import Papa from 'papaparse';
import CryptoJS from 'crypto-js';

// --- CSV Parsing ---
export type CSVRow = Record<string, string>;

export function parseCSV(
  csvString: string,
  config?: Papa.ParseConfig
): { data: CSVRow[]; errors: Papa.ParseError[] } {
  const result = Papa.parse<CSVRow>(csvString, {
    header: true,
    skipEmptyLines: true,
    ...config,
  });
  return { data: result.data, errors: result.errors };
}

// --- Encryption Utilities ---
export function encryptData(
  data: object,
  key: string
): string {
  const plaintext = JSON.stringify(data);
  return CryptoJS.AES.encrypt(plaintext, key).toString();
}

export function decryptData<T = any>(
  ciphertext: string,
  key: string
): T {
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  const decrypted = bytes.toString(CryptoJS.enc.Utf8);
  return JSON.parse(decrypted) as T;
}

// --- Key Derivation (PBKDF2) ---
export function deriveKey(
  password: string,
  salt: string,
  iterations = 10000
): string {
  return CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32,
    iterations,
  }).toString();
}

// --- Transaction Types ---
export interface Transaction {
  id?: string;
  userId: string;
  date: Date;
  amount: number;
  description: string;
  category: string;
  type: 'inflow' | 'outflow';
  isInternalTransfer: boolean;
  notes?: string;
  encryptedData?: string;
}

export interface Category {
  id?: string;
  userId: string;
  name: string;
  type: 'default' | 'custom';
  parentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// --- Default Categories ---
export const DEFAULT_CATEGORIES = [
  'Food',
  'Entertainment', 
  'Games',
  'Insurance',
  'Loan Payment',
  'Internal Transfers',
  'Clothing',
  'Grocery & Households',
  'Petrol',
  'Repairs & Maintenance'
];

// --- CSV Column Mapping ---
export interface CSVColumnMapping {
  date: string;
  amount: string;
  description: string;
  category?: string;
}

export function mapCSVToTransactions(
  csvData: CSVRow[],
  mapping: CSVColumnMapping,
  userId: string
): Transaction[] {
  return csvData.map((row, index) => {
    const amount = parseFloat(row[mapping.amount] || '0');
    const isNegative = amount < 0;
    
    return {
      userId,
      date: new Date(row[mapping.date]),
      amount: Math.abs(amount),
      description: row[mapping.description] || '',
      category: mapping.category ? (row[mapping.category] || 'Uncategorized') : 'Uncategorized',
      type: isNegative ? 'outflow' : 'inflow',
      isInternalTransfer: false,
      notes: '',
    };
  });
}