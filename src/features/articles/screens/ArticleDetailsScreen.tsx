import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Linking, ScrollView, Text, View } from 'react-native';

import { Banner } from '../../../components/Banner';
import { Button } from '../../../components/Button';
import { LoadingView } from '../../../components/LoadingView';
import { StateView } from '../../../components/StateView';
import type { HomeStackScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { makeStyles, radius, spacing, typography, useTheme } from '../../../theme';
import { formatDate } from '../../../utils/formatDate';
import { getErrorMessage } from '../../../utils/getErrorMessage';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { selectIsFavourite, toggleFavourite } from '../../favourites/favouritesSlice';
import { useGetArticleByIdQuery } from '../articlesApi';

// Receives only the article id, and loads the article itself.
export function ArticleDetailsScreen({ route }: HomeStackScreenProps<'ArticleDetails'>) {
  const { colors } = useTheme();
  const styles = useStyles();
  const { id } = route.params;
  const dispatch = useAppDispatch();
  const { data: article, error, isLoading, isFetching, refetch } = useGetArticleByIdQuery(id);
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, id));
  const [imageFailed, setImageFailed] = useState(false);
  const [linkError, setLinkError] = useState<string | null>(null);

  if (isLoading) {
    return <LoadingView message="Loading article…" />;
  }

  if (!article) {
    const notFound =
      typeof error === 'object' && error !== null && 'status' in error && error.status === 404;
    return (
      <StateView
        icon={notFound ? 'file-minus' : 'alert-triangle'}
        title={notFound ? 'Article not found' : "Couldn't load this article"}
        message={notFound ? 'It may have been removed.' : getErrorMessage(error)}
      >
        {notFound ? null : (
          <Button title="Retry" icon="refresh-cw" onPress={() => refetch()} loading={isFetching} />
        )}
      </StateView>
    );
  }

  const openFullArticle = async () => {
    setLinkError(null);
    try {
      await Linking.openURL(article.url);
    } catch {
      setLinkError("Couldn't open the article in your browser.");
    }
  };

  const authors = article.authors.map((author) => author.name).join(', ');
  const showImage = Boolean(article.image_url) && !imageFailed;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {showImage ? (
        <View>
          <Image
            source={{ uri: article.image_url }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
            accessibilityIgnoresInvertColors
          />
          <View style={styles.imageFavourite}>
            <FavouriteButton article={article} />
          </View>
        </View>
      ) : null}

      <View style={styles.body}>
        <View style={styles.meta}>
          <Feather name="radio" size={14} color={colors.primary} />
          <Text style={styles.source}>{article.news_site}</Text>
          <Text style={styles.muted}>· {formatDate(article.published_at)}</Text>
        </View>

        <Text style={styles.title} accessibilityRole="header">
          {article.title}
        </Text>
        {authors ? <Text style={styles.muted}>By {authors}</Text> : null}

        <Text style={styles.summary}>{article.summary}</Text>

        {linkError ? <Banner type="error" message={linkError} /> : null}

        <View style={styles.actions}>
          <Button
            title={isFavourite ? 'Remove from favourites' : 'Save to favourites'}
            icon="heart"
            variant={isFavourite ? 'secondary' : 'primary'}
            onPress={() => dispatch(toggleFavourite(article))}
          />
          <Button
            title="Read full article"
            icon="external-link"
            variant="secondary"
            onPress={openFullArticle}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const useStyles = makeStyles((colors) => ({
  screen: {
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingBottom: spacing.xxl,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.border,
  },
  imageFavourite: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  body: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  source: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
  },
  muted: {
    ...typography.caption,
    color: colors.textMuted,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  summary: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
}));
