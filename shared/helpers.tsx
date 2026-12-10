import { Badge, Flex, Text } from "@chakra-ui/react";
import dayjs from "dayjs";

export { COUNTRY_CODES } from "@/shared/countries";

export const lastUpdatedAt = (date?: Date) => {
  const updatedAt = dayjs(date).format("MMM D, YYYY h:mm A");

  return (
    <Flex justify="flex-end">
      <Text textStyle={"sm"} color={"gray.500"}>
        <Badge variant={"subtle"} size={"xs"}>
          {`Updated at: ${updatedAt}`}
        </Badge>
      </Text>
    </Flex>
  );
};
