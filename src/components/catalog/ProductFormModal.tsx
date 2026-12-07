import { Image } from 'expo-image';
import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import styles, { CATEGORIES, PALETTE } from '@/styles/appStyles';

interface ProductFormModalProps {
  visible: boolean;
  editingId: number | null;
  title: string;
  price: string;
  category: string;
  image: string;
  description: string;
  defaultImage: string;
  submitting: boolean;
  onChangeTitle: (value: string) => void;
  onChangePrice: (value: string) => void;
  onChangeCategory: (value: string) => void;
  onChangeImage: (value: string) => void;
  onChangeDescription: (value: string) => void;
  onSave: () => void;
  onClose: () => void;
}

/** Modal form for adding a new product or editing an existing product. */
export function ProductFormModal({
  visible,
  editingId,
  title,
  price,
  category,
  image,
  description,
  defaultImage,
  submitting,
  onChangeTitle,
  onChangePrice,
  onChangeCategory,
  onChangeImage,
  onChangeDescription,
  onSave,
  onClose,
}: ProductFormModalProps) {
  const isEditing = editingId !== null;
  const previewUri = image.trim() || defaultImage;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalBackdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <View style={styles.modalHeaderLeft}>
              <Text style={styles.modalTitle}>
                {isEditing ? `Edit Produk #${editingId}` : 'Tambah Produk Baru'}
              </Text>
              {isEditing && (
                <View style={styles.modeBadge}>
                  <Text style={styles.modeBadgeText}>Mode Edit</Text>
                </View>
              )}
            </View>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={onClose}>
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalBody} keyboardShouldPersistTaps="handled">
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Nama Produk</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Wireless Noise-Canceling Headphones"
                placeholderTextColor={PALETTE.placeholder}
                value={title}
                onChangeText={onChangeTitle}
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Harga (USD)</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 129.99"
                placeholderTextColor={PALETTE.placeholder}
                value={price}
                onChangeText={onChangePrice}
                keyboardType="decimal-pad"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Kategori</Text>
              <View style={styles.categoryOptionRow}>
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.categoryOptionChip,
                        active && styles.categoryOptionChipActive,
                      ]}
                      onPress={() => onChangeCategory(cat)}
                    >
                      <Text
                        style={[
                          styles.categoryOptionText,
                          active && styles.categoryOptionTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>URL Gambar (Opsional)</Text>
              <View style={styles.imagePreviewRow}>
                <Image
                  source={{ uri: previewUri }}
                  style={styles.imagePreviewThumb}
                  contentFit="contain"
                />
                <TextInput
                  style={[styles.input, { flex: 1 }]}
                  placeholder="Kosongkan untuk gambar default"
                  placeholderTextColor={PALETTE.placeholder}
                  value={image}
                  onChangeText={onChangeImage}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>Deskripsi</Text>
              <TextInput
                style={[styles.input, styles.inputMultiline]}
                placeholder="Jelaskan fitur utama atau spesifikasi produk..."
                placeholderTextColor={PALETTE.placeholder}
                value={description}
                onChangeText={onChangeDescription}
                multiline
              />
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.btnCancel}
              onPress={onClose}
              disabled={submitting}
            >
              <Text style={styles.btnCancelText}>Batal</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.btnPrimary,
                isEditing && styles.btnPrimaryEdit,
                submitting && styles.btnDisabled,
              ]}
              onPress={onSave}
              disabled={submitting}
            >
              <Text style={styles.btnText}>
                {submitting
                  ? 'Menyimpan...'
                  : isEditing
                  ? 'Simpan Perubahan'
                  : 'Tambah Produk'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
