import { Image } from 'expo-image';
import React from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles, { formatPrice, getCategoryStyle } from '@/styles/appStyles';
import { Product } from '@/types/product';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onEdit: (item: Product) => void;
  onDelete: (item: Product) => void;
}

/** Modal displaying complete product details with quick Edit and Delete actions. */
export function ProductDetailModal({
  product,
  onClose,
  onEdit,
  onDelete,
}: ProductDetailModalProps) {
  if (!product) return null;

  const categoryStyle = getCategoryStyle(product.category);

  return (
    <Modal
      visible={Boolean(product)}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHeaderLeft}>
              <Text style={styles.modalTitle}>Detail Produk #{product.id}</Text>
            </View>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={onClose}>
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody}>
            <View style={styles.detailImageBox}>
              <Image
                source={{ uri: product.image }}
                style={styles.detailImage}
                contentFit="contain"
                transition={150}
              />
            </View>

            <View style={styles.detailMetaRow}>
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
                >
                  {product.category}
                </Text>
              </View>

              {product.rating ? (
                <View style={styles.ratingPill}>
                  <Text style={styles.ratingStar}>★</Text>
                  <Text style={styles.ratingText}>
                    {product.rating.rate.toFixed(1)} ({product.rating.count} ulasan)
                  </Text>
                </View>
              ) : (
                <View style={styles.newPill}>
                  <Text style={styles.newPillText}>Produk Baru</Text>
                </View>
              )}
            </View>

            <Text style={styles.detailTitle}>{product.title}</Text>
            <Text style={styles.detailPrice}>{formatPrice(product.price)}</Text>

            <Text style={styles.detailDescLabel}>Deskripsi Produk</Text>
            <Text style={styles.detailDesc}>{product.description}</Text>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={[styles.btnDelete, { justifyContent: 'center', paddingVertical: 12 }]}
              onPress={() => {
                onClose();
                onDelete(product);
              }}
            >
              <Text style={styles.btnDeleteText}>Hapus</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btnPrimary, styles.btnPrimaryEdit]}
              onPress={() => {
                onClose();
                onEdit(product);
              }}
            >
              <Text style={styles.btnText}>Edit Produk</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
