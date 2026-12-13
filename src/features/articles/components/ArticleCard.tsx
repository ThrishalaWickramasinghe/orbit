import { Feather } from '@expo/vector-icons';
import { memo, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { makeStyles, radius, spacing, typography, useTheme } from '../../../theme';
import { formatDate } from '../../../utils/formatDate';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { Article } from '../types';

type Props = {
  article: Article;
  onPress: (id: number) => void;
};

// One article in the list: image, source + date, title and a short summary,
// with a favourite (heart) button on the image.
// memo() stops cards re-rendering when other items are added to the list.
export const ArticleCard = memo(function ArticleCard({ article, onPress }: Props) {
  const { colors } = useTheme();
  const styles = useStyles();
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(article.image_url) && !imageFailed;
  const date = formatDate(article.published_at);

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => onPress(article.id)}
        accessibilityRole="button"
        accessibilityLabel={`${article.title}, from ${article.news_site}`}
        accessibilityHint="Opens the article details"
        style={({ pressed }) => pressed && styles.pressed}
      >
        {showImage ? (
          <Image
            source={{ uri: article.image_url }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <View style={[styles.image, styles.imageFallback]}>
            <Feather name="image" size={32} color={colors.textMuted} />
          </View>
        )}

        <View style={styles.body}>
          <View style={styles.meta}>
            <Feather name="radio" size={14} color={colors.primary} />
            <Text style={styles.source} numberOfLines={1}>
              {article.news_site}
            </Text>
            {date ? <Text style={styles.date}>· {date}</Text> : null}
          </View>
          <Text style={styles.title} numberOfLines={2}>
            {article.title}
          </Text>
          <Text style={styles.summary} numberOfLines={3}>
            {article.summary}
          </Text>
        </View>
      </Pressable>

      {/* A sibling of the card's Pressable (not inside it), so it is its own
          button for screen readers and tapping it doesn't open the article. */}
      <View style={styles.favourite}>
        <FavouriteButton article={article} />
      </View>
    </View>
  );
});

const useStyles = makeStyles((colors) => ({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  favourite: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: colors.background,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  source: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.primary,
    flexShrink: 1,
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
  },
  title: {
    ...typography.heading,
    color: colors.text,
  },
  summary: {
    ...typography.body,
    color: colors.textMuted,
  },
}));
