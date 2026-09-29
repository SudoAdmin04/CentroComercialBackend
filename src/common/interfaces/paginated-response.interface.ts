export interface IPaginatedResponse<T> {
  total: number;
  data: T[];
}
