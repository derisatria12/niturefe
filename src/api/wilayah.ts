// API Wilayah Indonesia (emsifa/api-wilayah-indonesia)
// https://github.com/emsifa/api-wilayah-indonesia

const BASE_URL = 'https://www.emsifa.com/api-wilayah-indonesia/api';

export interface Province {
  id: string;
  name: string;
}

export interface Regency {
  id: string;
  province_id: string;
  name: string;
}

export interface District {
  id: string;
  regency_id: string;
  name: string;
}

export const wilayahApi = {
  /**
   * Get all provinces
   */
  getProvinces: async (): Promise<Province[]> => {
    const response = await fetch(`${BASE_URL}/provinces.json`);
    return response.json();
  },

  /**
   * Get regencies/cities by province ID
   */
  getRegenciesByProvince: async (provinceId: string): Promise<Regency[]> => {
    const response = await fetch(`${BASE_URL}/regencies/${provinceId}.json`);
    return response.json();
  },

  /**
   * Get districts by regency ID
   */
  getDistrictsByRegency: async (regencyId: string): Promise<District[]> => {
    const response = await fetch(`${BASE_URL}/districts/${regencyId}.json`);
    return response.json();
  },
};
