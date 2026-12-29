import { request } from "./client";

export interface ApiInsurancePlan {
  _id: number;
  title: string;
  price: number | string;
  coverage: string;
  popular?: boolean;
  features?: string[];
}

export const insuranceApi = {
  /** GET /api/v1/insurance/plans */
  getPlans: () => request<ApiInsurancePlan[]>("/api/v1/insurance/plans"),

  /** GET /api/v1/insurance/plans/:id */
  getPlan: (planId: string) =>
    request<ApiInsurancePlan>(`/api/v1/insurance/plans/${planId}`),
};
