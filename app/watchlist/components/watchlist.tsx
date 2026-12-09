"use client";

import { Breadcrumb, Button } from "@chakra-ui/react";
import { LuLoaderCircle } from "react-icons/lu";
import { AccordionWatchlist } from "@/app/watchlist/components/accordion-watchlist";
import {
  useDeleteWatchlist,
  useUpdateWatchlist,
  useWatchlists,
} from "@/app/watchlist/hooks";
import { toaster } from "@/components/ui/toaster";
import Loading from "@/shared/loading";

const Watchlist = () => {
  const {
    isPending,
    error,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useWatchlists();

  const updateWatchlist = useUpdateWatchlist(() => {
    toaster.create({
      title: `Watchlist can't be updated! Please try again later!`,
      type: "error",
    });
  });

  const deleteWatchlist = useDeleteWatchlist(() => {
    toaster.create({
      title: `Watchlist can't be deleted! Please try again later!`,
      type: "error",
    });
  });

  const handleUpdate = async (id: string, watchlistName: string) => {
    await updateWatchlist.mutateAsync({
      id,
      name: watchlistName,
    });

    toaster.create({
      title: `Watchlist updated successfully!`,
      type: "success",
    });
  };

  const handleDelete = async (id: string) => {
    await deleteWatchlist.mutateAsync({
      id,
    });

    toaster.create({
      title: `Watchlist deleted successfully!`,
      type: "success",
    });
  };

  if (isPending) return <Loading />;
  if (error) return `Error ${JSON.stringify(error)}`;

  return (
    <>
      <Breadcrumb.Root>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>
            <Breadcrumb.CurrentLink data-testid={"watchlist-link"}>
              Watchlist
            </Breadcrumb.CurrentLink>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
      <div>&nbsp;</div>
      <AccordionWatchlist
        {...{
          watchlists: data?.pages.flatMap((page) => page.items) ?? [],
          handleUpdate,
          handleDelete,
        }}
      />
      <div>&nbsp;</div>
      <Button
        variant="outline"
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage ? (
          "Loading more..."
        ) : hasNextPage ? (
          <>
            <LuLoaderCircle />
            Load more
          </>
        ) : (
          "No more items"
        )}
      </Button>
      <div>&nbsp;</div>
      {/*<Flex gap="4" justify="flex-start">*/}
      {/*  <Popover.Root open={open} onOpenChange={(e) => setOpen(e.open)}>*/}
      {/*    <Popover.Trigger asChild>*/}
      {/*      <Button variant="outline">*/}
      {/*        <LuCirclePlus/>*/}
      {/*        Create watchlist*/}
      {/*      </Button>*/}
      {/*    </Popover.Trigger>*/}
      {/*    <Portal>*/}
      {/*      <Popover.Positioner>*/}
      {/*        <Popover.Content>*/}
      {/*          <Popover.Arrow/>*/}
      {/*          <Popover.Body>*/}
      {/*            <Input placeholder="Watchlist name" size="sm" value={watchlist}*/}
      {/*                   onChange={e => setWatchlist(e.target.value)}/>*/}
      {/*            <Button mt="4" size="sm" variant="outline" onClick={handleCreate}>Create</Button>*/}
      {/*          </Popover.Body>*/}
      {/*        </Popover.Content>*/}
      {/*      </Popover.Positioner>*/}
      {/*    </Portal>*/}
      {/*  </Popover.Root>*/}
      {/*</Flex>*/}
    </>
  );
};

export default Watchlist;
