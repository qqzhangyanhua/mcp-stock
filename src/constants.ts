export const SEARCH_API = "http://searchapi.eastmoney.com/api/suggest/get";
export const QUOTE_API = "http://push2.eastmoney.com/api/qt/stock/get";
export const HISTORY_API = "http://push2his.eastmoney.com/api/qt/stock/kline/get";
export const INDEX_API = "http://push2.eastmoney.com/api/qt/ulist.np/get";

export const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

export const COMMON_HEADERS = {
  "User-Agent": USER_AGENT,
  Referer: "http://www.eastmoney.com/",
  Accept: "*/*",
  "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
};
