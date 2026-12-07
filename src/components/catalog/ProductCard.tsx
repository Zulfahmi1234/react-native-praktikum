import { Image } from 'expo-image';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import styles, { formatPrice, getCategoryStyle } from '@/styles/appStyles';
import { Product } from '@/types/product';

interface ProductCardProps {
  item: Product;
  width: number;
  isEditing: boolean;
  onPress: (item: Product) => void;
  onEdit: (item: Product) => void;
  onDelete: (item: Product) => void;
}

/** Displays a single catalog product card with rating, category badge, and CRUD actions. */
export function ProductCard({
  item,
  width,
  isEditing,
  onPress,
  onEdit,
  onDelete,
}: ProductCardProps) {
  const categoryStyle = getCategoryStyle(item.category);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => onPress(item)}
      style={[
        styles.card,
        { width },
        isEditing && styles.cardActiveEdit,
      ]}
    >
      <View style={styles.cardImageStage}>
        <Image
          source={{ uri: item.image }}
          style={styles.cardImage}
          contentFit="contain"
          transition={150}
        />
        <View style={styles.cardFloatingTop}>
          <View
            style={[
              styles.categoryPill,
              {
                backgroundColor: categoryStyle.bg,
                borderColor: categoryStyle.border,
              },
            ]}
          >
            <Text
              style={[styles.categoryPillText, { color: categoryStyle.text }]}
              numberOfLines={1}
            >
              {item.category}
            </Text>
          </View>

          {item.rating ? (
            <View style={styles.ratingPill}>
              <Text style={styles.ratingStar}>★</Text>
              <Text style={styles.ratingText}>{item.rating.rate.toFixed(1)}</Text>
            </View>
          ) : (
            <View style={styles.newPill}>
              <Text style={styles.newPillText}>Baru</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.cardBodyBox}>
        <View>
          <Text style={styles.cardTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.cardDesc} numberOfLines={2}>
            {item.description}
          </Text>
        </View>

        <View>
          <View style={styles.cardPriceRow}>
            <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>
            {item.rating && (
              <Text style={styles.cardReviewCount}>
                {item.rating.count} ulasan
              </Text>
            )}
          </View>

          <View style={styles.cardActions}>
            <TouchableOpacity
              style={styles.btnEdit}
              onPress={(e) => {
                e.stopPropagation();
                onEdit(item);
              }}
            >
              <Text style={styles.btnEditText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btnDelete}
              onPress={(e) => {
                e.stopPropagation();
                onDelete(item);
              }}
            >
              <Text style={styles.btnDeleteText}>Hapus</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
