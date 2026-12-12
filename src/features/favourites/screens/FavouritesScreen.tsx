import { StateView } from '../../../components/StateView';

// Placeholder: the saved-articles list replaces this in the favourites step.
export function FavouritesScreen() {
  return (
    <StateView
      icon="heart"
      title="No favourites yet"
      message="Tap the heart on an article to save it here."
    />
  );
}
