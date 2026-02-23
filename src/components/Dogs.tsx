import { useGetDogs } from "@/queries/Dogs";
import { useMemo } from "react";
import DogCard from "./DogCard";

export default function Dogs() {
  const { data, isPending, error } = useGetDogs();

  const dogs = useMemo(() => {
    if (!data) return null;
    return data;
  }, [data]);

  if (error) return <div className="text-center mt-10 font-bold text-lg text-gray-500">Oops! Something happened, please reload the page.</div>;

  if (isPending) return <div className="text-center mt-10 font-bold text-lg text-gray-500">Loading... (BTW this should be a spinner)</div>;

  if (!dogs || dogs.length === 0) return <div className="text-center mt-10 font-bold text-lg text-gray-500">No dogs found.</div>;

  return (
    <div>
      {dogs?.map((dog) => (
        <DogCard key={dog.id} {...dog} />
      ))}
    </div>
  );
}
