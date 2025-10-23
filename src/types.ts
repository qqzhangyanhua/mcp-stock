export interface StockSearchResult {
  Code: string;
  Name: string;
  SecurityTypeName: string;
}

export interface SearchResponse {
  QuotationCodeTable: {
    Status: number;
    Data?: StockSearchResult[];
  };
}

export interface QuoteResponse {
  rc: number;
  msg?: string;
  data?: {
    f43: number;
    f44: number;
    f45: number;
    f46: number;
    f47: number;
    f48: number;
    f58: string;
    f60: number;
    f168: number;
    f169: number;
    f170: number;
    f171?: number;
    f162: number;
    [key: string]: number | string | undefined;
  };
}

export interface StockData {
  code: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  amount: number;
  high: number;
  low: number;
  open: number;
  lastClose: number;
  turnoverRate: number;
  peRatio: number;
  amplitude: number;
  time: string;
  buyOrders: Array<{ price: number; volume: number }>;
  sellOrders: Array<{ price: number; volume: number }>;
}

export interface HistoryDataPoint {
  date: string;
  open: number;
  close: number;
  high: number;
  low: number;
  volume: number;
  amount: number;
  changePercent: number;
}

export interface HistoryResponse {
  rc: number;
  msg?: string;
  data?: {
    code: string;
    name: string;
    klines: string[];
  };
}

export interface IndexData {
  code: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  amount: number;
  time: string;
}

export interface IndexResponse {
  rc: number;
  msg?: string;
  data?: {
    diff: Array<{
      f12: string;
      f14: string;
      f2: number;
      f3: number;
      f4: number;
      f5: number;
      f6: number;
    }>;
  };
}
