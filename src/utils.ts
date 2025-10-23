export function getStockMarket(code: string): [number, string] {
  if (code.match(/^(000|002|300|301)/)) {
    return [0, `0.${code}`];
  } else if (code.match(/^(600|601|603|605|688)/)) {
    return [1, `1.${code}`];
  }
  throw new Error(`不支持的股票代码格式：${code}`);
}

export function formatNumber(num: number, scale: number = 1): string {
  return (num / scale).toFixed(2);
}
