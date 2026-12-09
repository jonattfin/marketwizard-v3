"use client";

import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { watchlistApi } from "./api";
import type { WatchlistPage } from "./types";

export const watchlistKeys = {
  all: ["watchlist"] as const,
};

export function useWatchlists() {
  return useInfiniteQuery<WatchlistPage, Error>({
    queryKey: watchlistKeys.all,
    queryFn: ({ pageParam }) => watchlistApi.fetchPage(String(pageParam)),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    initialPageParam: "0",
  });
}

export function useUpdateWatchlist(onError?: (error: Error) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) =>
      watchlistApi.update(id, name),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: watchlistKeys.all }),
    onError,
  });
}

export function useDeleteWatchlist(onError?: (error: Error) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string }) => watchlistApi.remove(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: watchlistKeys.all }),
    onError,
  });
}

export function useCreateWatchlistItem(onError?: (error: Error) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      watchlistId,
      ticker,
    }: {
      watchlistId: string;
      ticker: string;
    }) => watchlistApi.createItem(watchlistId, ticker),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: watchlistKeys.all }),
    onError,
  });
}

export function useDeleteWatchlistItem(onError?: (error: Error) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      watchlistId,
      itemId,
    }: {
      watchlistId: string;
      itemId: string;
    }) => watchlistApi.removeItem(watchlistId, itemId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: watchlistKeys.all }),
    onError,
  });
}
