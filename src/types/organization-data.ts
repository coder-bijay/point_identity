export interface Plan {
  plan_name: string;
  period: string;
  category: string;
  product: string;
  type: string; // Update with actual types
  users_number: number;
  monthly_fee: number;
  annually_fee: number;
  fee_per_user: number;
  fee_per_api_call: number;
  currency: string;
}
