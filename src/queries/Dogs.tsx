import { useQuery } from "@tanstack/react-query";
import api from "../api/api";

interface Range {
  max: number;
  min: number;
}
interface GetDogsResponse {
  id: string;
  type: string;
  relationships: Object;
  attributes: {
    name: string;
    description: string;
    life: Range;
    male_weight: Range;
    female_weight: Range;
    hypoallergenic: boolean;
  };
}

export const useGetDogs = (opts?: { page?: number; size?: number }) => {
  const getDogs = (): Promise<GetDogsResponse[]> => {
    const url = new URL("https://dogapi.dog/api/v2/breeds");
    const page = opts?.page ?? 1;
    const size = opts?.size ?? 5;
    url.searchParams.append("page[number]", page.toString());
    url.searchParams.append("page[size]", size.toString());
    return api.get(url.toString()).then((res) => res.data.data);
  };

  return useQuery({ queryKey: ["dogs"], queryFn: () => getDogs(), retry: 1 });
};
