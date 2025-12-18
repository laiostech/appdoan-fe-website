export const API_CONFIG = {
  BASE_URL: "http://192.168.1.127:8080",

  ENDPOINTS: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",

    NEWS: "/api/news",
    NEWS_BY_ID: (id: string) => `/api/news/${id}`,
    NEWS_BY_CATEGORY: (category: string) => `/api/news?category=${category}`,

    IMAGES_UPLOAD: "/api/images/upload",

    USERS: "/api/users",

    COMPANIES: "/api/military/companies",
    COMPANY_BY_ID: (id: string) => `/api/military/companies/${id}`,
    COMPANY_SOLDIERS: (id: string) => `/api/military/companies/${id}/soldiers`,
    SOLDIERS: "/api/military/soldiers",
    SOLDIER_BY_ID: (id: string) => `/api/military/soldiers/${id}`,
    SOLDIERS_STATISTICS: "/api/military/soldiers/statistics",

    AI_CHAT: "/api/ai/chat",

    NEWS_TU_TUONG_MONTHS: "/api/news-tutuong/news-months",
    NEWS_TU_TUONG_MONTH_BY_ID: (id: string) => `/api/news-tutuong/news-months/${id}`,
    NEWS_TU_TUONG_DANH_SACH_QUAN_NHAN: (id: string) => `/api/news-tutuong/news-months/${id}/danh_sach_quan_nhan`,
    NEWS_TU_TUONG_KET_QUA_PHAN_LOAI: (id: string) => `/api/news-tutuong/news-months/${id}/ket_qua_phan_loai`,
    DANH_SACH_QUAN_NHAN: "/api/news-tutuong/danh-sach-quan-nhan",
    KET_QUA_PHAN_LOAI: "/api/news-tutuong/ket-qua-phan-loai",
  }
}

export const buildApiUrl = (endpoint: string) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`
}

