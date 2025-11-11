import { api } from "@/api";
import { Class } from "@/types";
import { useQuery } from "@tanstack/react-query";

export function useClass(): {
  data: Class[] | undefined;
  isLoading: boolean;
  isSuccess: boolean;
};

export function useClass(id: string | number): {
  data: Class | undefined;
  isLoading: boolean;
  isSuccess: boolean;
};

export function useClass(id?: string | number) {
  const endpoint = "/classes";

  async function getSchools() {
    const { data } = await api.get<Class[]>(endpoint);
    return data;
  }

  async function getSchool(id: string | number) {
    const { data } = await api.get<Class>(`${endpoint}/${id}`);
    return data;
  }

  const { data, isLoading, isSuccess } = useQuery<Class | Class[]>({
    queryKey: id ? ["class", id] : ["classes"],
    queryFn: () => (id ? getSchool(id) : getSchools()),
  });

  return {
    data: data as Class[] | Class | undefined,
    isLoading,
    isSuccess,
  };
}
