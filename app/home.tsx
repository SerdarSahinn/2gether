import { Redirect } from 'expo-router';

/** Eski rota — guest / login artık `/(app)` shell’e düşer. */
export default function HomeRedirect() {
  return <Redirect href="/(app)" />;
}
