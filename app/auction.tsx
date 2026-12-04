import { router, useLocalSearchParams } from 'expo-router';
import { AuctionScreen } from '../components/auction/AuctionScreen';
import { AUCTION_DEFAULT_OPPONENT } from '../constants/auction';

export default function AuctionRoute() {
  const params = useLocalSearchParams<{ opponent?: string }>();
  const opponent =
    typeof params.opponent === 'string' && params.opponent.trim().length > 0
      ? params.opponent.trim()
      : AUCTION_DEFAULT_OPPONENT;

  return (
    <AuctionScreen
      opponentName={opponent}
      onExit={() => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.replace('/(app)');
        }
      }}
    />
  );
}
