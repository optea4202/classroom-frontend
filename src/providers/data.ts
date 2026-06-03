import {BaseRecord, DataProvider, GetListParams, GetListResponse} from "@refinedev/core";
import { MOCK_SUBJECTS } from "@/constants";

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({ resource, filters }: GetListParams) : Promise<GetListResponse<TData>> => {
    if(resource !== 'subjects') return  { data: [] as TData[], total: 0 };

    let data = [...MOCK_SUBJECTS];

    if (filters) {
      for (const filter of filters) {
        if ("field" in filter && "operator" in filter) {
          const { field, operator, value } = filter;
          if (field === "department" && operator === "eq" && value) {
            data = data.filter(item => item.department === value);
          }
          if (field === "name" && operator === "contains" && value) {
            data = data.filter(item => 
              item.name.toLowerCase().includes(String(value).toLowerCase())
            );
          }
        }
      }
    }

    return {
      data: data as unknown as TData[],
      total: data.length,
    }
  },

  getOne: async () => {throw new Error('This function is not present in mock')},
  create: async () => {throw new Error('This function is not present in mock')},
  update: async () => {throw new Error('This function is not present in mock')},
  deleteOne: async () => {throw new Error('This function is not present in mock')},

  getApiUrl: () => '',
}