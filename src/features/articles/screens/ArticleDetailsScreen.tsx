import { StateView } from '../../../components/StateView';
import type { HomeStackScreenProps } from '../../../navigation/types';

// Placeholder: in the details step this loads the article by `id` from the API.
export function ArticleDetailsScreen({ route }: HomeStackScreenProps<'ArticleDetails'>) {
  const { id } = route.params;

  return (
    <StateView
      icon="file-text"
      title={`Article #${id}`}
      message="Article details come in the details step."
    />
  );
}
