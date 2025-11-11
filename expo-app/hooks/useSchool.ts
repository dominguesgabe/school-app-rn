import { api } from "@/api";
import { School } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useSchool(): {
  data: School[] | undefined;
  isLoading: boolean;
  isSuccess: boolean;
};

export function useSchool(id: string | number): {
  data: School | undefined;
  isLoading: boolean;
  isSuccess: boolean;
};

export function useSchool(id?: string | number) {
  const endpoint = "/schools";

  async function getSchools() {
    const { data } = await api.get<School[]>(endpoint);
    return data;
  }

  async function getSchool(id: string | number) {
    const { data } = await api.get<School>(`${endpoint}/${id}`);
    return data;
  }

  const { data, isLoading, isSuccess } = useQuery<School | School[]>({
    queryKey: id ? ["school", id] : ["schools"],
    queryFn: () => (id ? getSchool(id) : getSchools()),
  });

  return {
    data: data as School[] | School | undefined,
    isLoading,
    isSuccess,
  };
}
