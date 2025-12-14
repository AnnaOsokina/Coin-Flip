import { Box, Card, Heading } from "@radix-ui/themes";

import { HouseInitialize } from "./HouseInitialize";
import { HouseFinishGame } from "./HouseFinishGame";


export function HouseSesh() {
  return (
    <Box style={{ flexGrow: 1, flexShrink: 0 }}>
      <Card style={{ width: "100%" }}>
        <Heading size="4" align={"center"}>
          House
        </Heading>
        <HouseInitialize />
        <HouseFinishGame />
      </Card>
    </Box>
  );
}