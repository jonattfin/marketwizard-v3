'use client';

import { Button, HStack } from "@chakra-ui/react"

export default function Home() {
  return (
    <div>
      <main>
        Hello World!
        <HStack>
          <Button>Click me</Button>
          <Button>Click me</Button>
        </HStack>
      </main>
    </div>
  );
}
