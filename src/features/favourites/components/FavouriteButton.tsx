import { Feather } from '@expo/vector-icons';
import { Pressable } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { makeStyles, MIN_TOUCH_TARGET, useTheme } from '../../../theme';
import type { Article } from '../../articles/types';
import { selectIsFavourite, toggleFavourite } from '../favouritesSlice';

type Props = {
  article: Article;
};

// Round heart button that adds/removes an article from favourites.
// Feather has no filled heart, so "saved" is shown with a filled pink circle.
export function FavouriteButton({ article }: Props) {
  const { colors } = useTheme();
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, article.id));

  return (
    <Pressable
      onPress={() => dispatch(toggleFavourite(article))}
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: isFavourite }}
      hitSlop={4}
      style={({ pressed }) => [
        styles.button,
        isFavourite ? styles.active : styles.inactive,
        pressed && styles.pressed,
      ]}
    >
      <Feather
        name="heart"
        size={20}
        color={isFavourite ? colors.onFavourite : colors.favourite}
      />
    </Pressable>
  );
}

const useStyles = makeStyles((colors) => ({
  button: {
    width: MIN_TOUCH_TARGET,
    height: MIN_TOUCH_TARGET,
    borderRadius: MIN_TOUCH_TARGET / 2,
    alignItems: 'center',
    justifyContent: 'center',
    // Light shadow so the button stands out on top of photos.
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  active: {
    backgroundColor: colors.favourite,
  },
  inactive: {
    backgroundColor: colors.surface,
  },
  pressed: {
    transform: [{ scale: 0.92 }],
  },
}));
