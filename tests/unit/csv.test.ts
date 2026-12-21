import { describe, expect, it } from 'vitest';
import { escapeCsvCell, neutralizeCsvFormula, serializeCsvRows } from '@/lib/security/csv';

describe('neutralizeCsvFormula', () => {
  it('prefixes dangerous spreadsheet formula starters with a single quote', () => {
    expect(neutralizeCsvFormula('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");
    expect(neutralizeCsvFormula('+1+1')).toBe("'+1+1");
    expect(neutralizeCsvFormula('-100')).toBe("'-100");
    expect(neutralizeCsvFormula('@cmd')).toBe("'@cmd");
    expect(neutralizeCsvFormula('\tcmd')).toBe("'\tcmd");
    expect(neutralizeCsvFormula('\rcmd')).toBe("'\rcmd");
  });

  it('leaves normal text unchanged', () => {
    expect(neutralizeCsvFormula('Steel Coat Gold')).toBe('Steel Coat Gold');
    expect(neutralizeCsvFormula('GI01')).toBe('GI01');
  });
});

describe('escapeCsvCell', () => {
  it('handles null, undefined, numbers, booleans, commas, quotes, and newlines', () => {
    expect(escapeCsvCell(null)).toBe('');
    expect(escapeCsvCell(undefined)).toBe('');
    expect(escapeCsvCell(1749)).toBe('1749');
    expect(escapeCsvCell(true)).toBe('true');
    expect(escapeCsvCell('Kanpur, UP')).toBe('"Kanpur, UP"');
    expect(escapeCsvCell('Glossic "Pro"')).toBe('"Glossic ""Pro"""');
    expect(escapeCsvCell('line1\nline2')).toBe('"line1\nline2"');
  });

  it('neutralizes formulas inside quoted cells as well', () => {
    expect(escapeCsvCell('=HYPERLINK("http://x","click")')).toBe(
      `"'=HYPERLINK(""http://x"",""click"")"`,
    );
  });
});

describe('serializeCsvRows', () => {
  it('produces CRLF-delimited RFC 4180 output', () => {
    const csv = serializeCsvRows(
      ['sku', 'name', 'price_inr'],
      [
        ['GI01', 'Sunlight Gold, Glossy', 1749],
        ['GI02', '=BAD()', 1749],
      ],
    );
    expect(csv).toBe(
      'sku,name,price_inr\r\nGI01,"Sunlight Gold, Glossy",1749\r\nGI02,\'=BAD(),1749',
    );
  });
});
