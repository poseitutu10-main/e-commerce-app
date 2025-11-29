import { useQuery } from "@tanstack/react-query";

const useFetch = (queryKey: string) => {
  const {} = useQuery({
    queryKey: [queryKey]
  })

  return {};
};

export default useFetch;
