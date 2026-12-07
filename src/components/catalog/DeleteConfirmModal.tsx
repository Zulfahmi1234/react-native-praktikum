import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from '@/styles/appStyles';
import { Product } from '@/types/product';

interface DeleteConfirmModalProps {
  product: Product | null;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Confirmation dialog shown before deleting a catalog product. */
export function DeleteConfirmModal({
  product,
  deleting,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  return (
    <Modal
      visible={Boolean(product)}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.modalBackdrop}>
        <View style={styles.confirmCard}>
          <Text style={styles.confirmTitle}>Hapus Produk?</Text>
          <Text style={styles.confirmMessage}>
            Anda akan menghapus{' '}
            <Text style={styles.confirmProductName}>{product?.title}</Text> dari
            katalog. Tindakan ini tidak dapat dibatalkan.
          </Text>

          <View style={styles.confirmBtnRow}>
            <TouchableOpacity
              style={styles.btnCancel}
              onPress={onCancel}
              disabled={deleting}
            >
              <Text style={styles.btnCancelText}>Batal</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btnDangerSolid, deleting && styles.btnDisabled]}
              onPress={onConfirm}
              disabled={deleting}
            >
              <Text style={styles.btnText}>
                {deleting ? 'Menghapus...' : 'Ya, Hapus'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
