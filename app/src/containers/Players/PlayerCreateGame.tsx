import { useContext, useState } from "react";
import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";
import { TransactionBlock } from "@mysten/sui.js/transactions";
import {
  Box,
  Container,
  Heading,
  TextFieldInput,
  Text,
  Button,
} from "@radix-ui/themes";
import { toast } from "react-toastify";
import { MIST_PER_SUI, toB64 } from "@mysten/sui.js/utils";

import { PACKAGE_ID } from "../../constants";
import { SuiTransactionBlockResponse } from "@mysten/sui.js/client";
import { useFetchCounterNft } from "./useFetchCounterNft";
import { HouseDataContext } from "../House/HouseDataContext";

export function PlayerCreateGame() {
  const { mutate: execCreateGame } = useSignAndExecuteTransaction();
  const { data: counterNFTData } = useFetchCounterNft();

  const [guess, setGuess] = useState("");
  const [stake, setStake] = useState(0);

  const [houseDataId] = useContext(HouseDataContext);

  return (
    <Container mb={"4"}>
      <Heading size="3" mb="2">
        Create Game
      </Heading>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const txb = new TransactionBlock();
          const [stakeCoin] = txb.splitCoins(txb.gas, [
            MIST_PER_SUI * BigInt(stake),
          ]);
          txb.moveCall({
            target: `${PACKAGE_ID}::single_player_satoshi::start_game`,
            arguments: [
              txb.pure.string(guess),
              txb.object(counterNFTData[0].data?.objectId!),
              stakeCoin,
              txb.object(houseDataId),
            ],
          });

          // build() returns Uint8Array of the serialized tx (some versions may require a provider argument)
          const txBytes = await txb.build();
          const serialized = toB64(txBytes);

          execCreateGame(
            { transaction: serialized },
            {
              onError: (err) => toast.error(err.message),
              onSuccess: (result: SuiTransactionBlockResponse) =>
                toast.success(`Digest: ${result.digest}`),
            }
          );
        }}
      >
        <Box mb="3">
          <Text>Guess</Text>
          <TextFieldInput
            required
            placeholder="Guess (H or T)"
            onChange={(e) => {
              setGuess(e.target.value);
            }}
          />
        </Box>

        <Box mb="3">
          <Text>Stake</Text>
          <TextFieldInput
            required
            placeholder="Stake (in SUI)"
            onChange={(e) => {
              setStake(Number(e.target.value));
            }}
          />
        </Box>

        <Button
          disabled={isLoading || counterNFTData.length <= 0}
          type="submit"
        >
          Create Game
        </Button>
      </form>
    </Container>
  );
}
