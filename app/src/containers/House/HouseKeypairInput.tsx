import { useContext } from "react";
import { Box, Container, Text, Heading, Callout } from "@radix-ui/themes";
import { InfoCircledIcon } from "@radix-ui/react-icons";
import { HouseKeypairContext } from "./HouseKeypairContext";

export function HouseKeypairInput() {
  const [housePrivHex, , setHousePrivHex] = useContext(HouseKeypairContext);

  return (
    <Container mb="4">
      <Heading size="3" mb="2">
        Input House Keypair
      </Heading>

      <Callout.Root mb="2">
        <Callout.Icon>
          <InfoCircledIcon />
        </Callout.Icon>
        <Callout.Text>
          Input the House Private Key every time we refresh the page
        </Callout.Text>
      </Callout.Root>

      <Box mb="3">
        <Text>House Private Key</Text>
        <input
          type="text"
          required
          placeholder="House Private Key (Hex string without 0x prefix)"
          value={housePrivHex}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setHousePrivHex(e.target.value)
          }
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
