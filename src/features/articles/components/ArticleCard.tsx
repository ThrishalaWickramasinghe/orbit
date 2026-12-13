import { Feather } from '@expo/vector-icons';
import { memo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../../../theme';
import { formatDate } from '../../../utils/formatDate';
import type { Article } from '../types';

type Props = {
  article: Article;
  onPress: (id: number) => void;
};

// One article in the list: image, source + date, title and a short summary.
// memo() stops cards re-rendering when other items are added to the list.
export const ArticleCard = memo(function ArticleCard({ article, onPress }: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(article.image_url) && !imageFailed;
  const date = formatDate(article.published_at);

  return (
    <Pressable
      onPress={() => onPress(article.id)}
      accessibilityRole="button"
      accessibilityLabel={`${article.title}, from ${article.news_site}`}
      accessibilityHint="Opens the article details"
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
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
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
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
});
