import { useContext } from "react";
import { Box, Container, Text, Heading, Callout } from "@radix-ui/themes";
import { InfoCircledIcon } from "@radix-ui/react-icons";
import { HouseDataContext } from "./HouseDataContext";

export function HouseDataInput() {
  const [houseDataId, setHouseDataId] = useContext(HouseDataContext);

  return (
    <Container mb="4">
      <Heading size="3" mb="2">
        Input HouseData ID
      </Heading>

      <Callout.Root mb="2">
        <Callout.Icon>
          <InfoCircledIcon />
        </Callout.Icon>
        <Callout.Text>
          Input HouseData ID every time we refresh the page. HouseData exists
          only after initialization
        </Callout.Text>
      </Callout.Root>

      <Box mb="3">
        <Text>HouseData ID</Text>
        <input
          type="text"
          required
          placeholder="HouseData ID"
          value={houseDataId}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setHouseDataId(e.target.value);
          }}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginTop: "4px",
          }}
        />
      </Box>
    </Container>
  );
}
