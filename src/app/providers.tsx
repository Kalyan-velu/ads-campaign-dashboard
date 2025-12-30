"use client";

import {QueryClientProvider} from "@tanstack/react-query";
// import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import type {FC, ReactNode} from "react";
import {getQueryClient} from "@/lib/query-client";

const Providers: FC<{ children: ReactNode }> = ({ children }) => {
  const queryClient = getQueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      {/*<ReactQueryDevtools />*/}
      {children}
    </QueryClientProvider>
  );
};

export default Providers;
