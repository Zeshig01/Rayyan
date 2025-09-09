export const BASE_URL = 'http://localhost:8000';
// export const SOCKET_URL = 'https://api.tradetoday.io:8000';

// const BASE_URL = import.meta.env.VITE_BASE_URL;
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;


export const endpoints = {
  WebSocketURL:`ws://${SOCKET_URL}/ws/update`,
  marketBinanceData: `ws://${SOCKET_URL}/ws/binance-data/`,
  
  userRegister: `${BASE_URL}/api/auth/signup`,
  userLogin: `${BASE_URL}/api/auth/login`,

  predictedGraph: `${BASE_URL}/predict/`,
  getMarketIndex: `${BASE_URL}/market-index/`,
  getFgChart: `${BASE_URL}/fg_chart/`,
  getUserProfile: `${BASE_URL}/user/profile/`,
  getActiveStatus: `${BASE_URL}/user/check-subscription-status/`,

  postContact: `${BASE_URL}/user/contact-us/`,
  editUserProfile: `${BASE_URL}/user/edit-user/`,
  subscribeNewsletter: `${BASE_URL}/user/subscribe/`,

  resetPassword: `${BASE_URL}/user/reset-password/`,
  sendVarifyCode: `${BASE_URL}/user/request-reset/`,
  varifyOTP: `${BASE_URL}/user/verify-code/`,

  
}


