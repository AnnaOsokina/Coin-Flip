import { Transaction } from "@mysten/sui/transactions";
import { useSignAndExecuteTransaction } from "@mysten/dapp-kit";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  Container,
  Heading,
  Button,
  Text,
  Box,
} from "@radix-ui/themes";

import { useFetchCounterNft } from "./useFetchCounterNft";
import { PACKAGE_ID } from "../../constants";

export function PlayerListCounterNft() {
  const { data = [], isLoading, error, refetch } = useFetchCounterNft();
  const { mutate: execCreateCounterNFT } = useSignAndExecuteTransaction();

  const handleMint = () => {
    const txb = new Transaction();

    const [counterNft] = txb.moveCall({
      target: `${PACKAGE_ID}::counter_nft::mint`,
    });

    txb.moveCall({
      target: `${PACKAGE_ID}::counter_nft::transfer_to_sender`,
      arguments: [counterNft],
    });

    execCreateCounterNFT(
      { transaction: txb },
      {
        onError: (err) => {
          toast.error(err.message);
        },
        onSuccess: (result) => {
          toast.success(`Digest: ${result.digest}`);
          refetch?.();
        },
      }
    );
  };

  return (
    <Container mb="4">
      <Heading size="3" mb="2">
        Counter NFTs
      </Heading>

      <Button onClick={handleMint}>Mint Counter NFT</Button>

      {error && <Text>Error: {error.message}</Text>}

      <Box mb="3">
        {data.length > 0 ? (
          data.map((it:any) => (
            <Box key={it.data?.objectId}>
              <Text weight="bold">Object ID:</Text>
              <Text>{it.data?.objectId}</Text>
              <Text weight="bold">Object Type:</Text>
              <Text>{it.data?.type}</Text>
            </Box>
          ))
        ) : (
          <Text>No CounterNFT Owned</Text>
        )}
      </Box>
    </Container>
  );
}
