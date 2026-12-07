import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DeleteConfirmModal } from '@/components/catalog/DeleteConfirmModal';
import { ProductCard } from '@/components/catalog/ProductCard';
import { ProductDetailModal } from '@/components/catalog/ProductDetailModal';
import { ProductFormModal } from '@/components/catalog/ProductFormModal';
import api from '@/services/api';
import styles, {
  CATEGORIES,
  formatPrice,
  PALETTE,
} from '@/styles/appStyles';
import { NewProduct, Product } from '@/types/product';
import { getApiErrorMessage } from '@/utils/errorHelper';

const DEFAULT_IMAGE = 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc';

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: 'default', label: 'Default' },
  { key: 'price-asc', label: 'Termurah' },
  { key: 'price-desc', label: 'Termahal' },
  { key: 'rating-desc', label: 'Rating' },
];

interface FlashMessage {
  text: string;
  type: 'success' | 'error';
}

export default function App() {
  const { width: windowWidth } = useWindowDimensions();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const [flash, setFlash] = useState<FlashMessage | null>(null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [formVisible, setFormVisible] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [image, setImage] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<boolean>(false);

  // Responsive grid metrics so cards align cleanly across mobile, tablet, and desktop web
  const horizontalPadding = windowWidth >= 768 ? 28 : 16;
  const containerWidth = Math.min(windowWidth, 1140);
  const numColumns = windowWidth >= 1024 ? 3 : windowWidth >= 640 ? 2 : 1;
  const gridGap = 16;
  const innerWidth = Math.max(containerWidth - horizontalPadding * 2, 260);
  const cardWidth =
    numColumns === 1
      ? innerWidth
      : Math.floor((innerWidth - gridGap * (numColumns - 1)) / numColumns);

  const showFlash = (text: string, type: 'success' | 'error' = 'success'): void => {
    if (flashTimer.current) clearTimeout(flashTimer.current);
    setFlash({ text, type });
    flashTimer.current = setTimeout(() => {
      setFlash(null);
    }, 3200);
  };

  const resetForm = (): void => {
    setEditingId(null);
    setTitle('');
    setPrice('');
    setCategory(CATEGORIES[0]);
    setImage('');
    setDescription('');
  };

  const closeFormModal = (): void => {
    setFormVisible(false);
    resetForm();
  };

  const openCreateModal = (): void => {
    resetForm();
    setFormVisible(true);
  };

  const fetchProducts = async (
    signal?: AbortSignal,
    isRefresh = false
  ): Promise<void> => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const res = await api.get<Product[]>('/products', {
        params: { limit: 8 },
        signal,
      });
      setProducts(res.data);
    } catch (err) {
      const msg = getApiErrorMessage(err);
      if (msg) {
        setError(msg);
        showFlash(msg, 'error');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(controller.signal);

    return () => {
      controller.abort();
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, []);

  const availableCategories = useMemo(() => {
    const unique = new Set<string>(products.map((p) => p.category));
    return ['all', ...Array.from(unique)];
  }, [products]);

  const stats = useMemo(() => {
    const count = products.length;
    const categoryCount = new Set(products.map((p) => p.category)).size;
    const avgPrice =
      count > 0
        ? products.reduce((sum, p) => sum + p.price, 0) / count
        : 0;
    return { count, categoryCount, avgPrice };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating-desc') {
      return [...list].sort(
        (a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0)
      );
    }
    return list;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const handleSave = async (): Promise<void> => {
    const priceNum = Number(price);
    if (!title.trim() || !description.trim() || isNaN(priceNum) || priceNum <= 0) {
      showFlash('Mohon lengkapi nama, harga (> 0), dan deskripsi produk.', 'error');
      return;
    }

    const currentProduct =
      editingId !== null ? products.find((p) => p.id === editingId) : undefined;
    const resolvedImage = image.trim() || currentProduct?.image || DEFAULT_IMAGE;

    setSubmitting(true);
    try {
      if (editingId !== null && currentProduct) {
        const payload: NewProduct = {
          title: title.trim(),
          price: priceNum,
          description: description.trim(),
          category,
          image: resolvedImage,
        };

        await api.put(`/products/${editingId}`, payload);

        setProducts((prev) =>
          prev.map((item) =>
            item.id === editingId ? { ...item, ...payload } : item
          )
        );
        const savedId = editingId;
        closeFormModal();
        showFlash(`Perubahan pada produk #${savedId} berhasil disimpan.`);
      } else {
        const payload: NewProduct = {
          title: title.trim(),
          price: priceNum,
          description: description.trim(),
          category,
          image: resolvedImage,
        };

        const res = await api.post<{ id: number }>('/products', payload);

        const isDuplicateId = products.some((p) => p.id === res.data.id);
        const safeId = isDuplicateId ? Date.now() : res.data.id;

        setProducts((prev) => [{ ...payload, id: safeId }, ...prev]);
        closeFormModal();
        showFlash('Produk baru berhasil ditambahkan ke katalog.');
      }
    } catch (err) {
      const msg = getApiErrorMessage(err);
      if (msg) showFlash(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (item: Product): void => {
    setEditingId(item.id);
    setTitle(item.title);
    setPrice(String(item.price));
    setCategory(item.category);
    setImage(item.image);
    setDescription(item.description);
    setFormVisible(true);
  };

  const confirmDelete = async (): Promise<void> => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;

    setDeleting(true);
    try {
      await api.delete(`/products/${targetId}`);
      setProducts((prev) => prev.filter((item) => item.id !== targetId));
      if (editingId === targetId) closeFormModal();
      setDeleteTarget(null);
      showFlash(`Produk #${targetId} berhasil dihapus dari katalog.`);
    } catch (err) {
      const msg = getApiErrorMessage(err);
      if (msg) showFlash(msg, 'error');
    } finally {
      setDeleting(false);
    }
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'all' ||
    sortBy !== 'default';

  const resetFilters = (): void => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
  };

  const renderListHeader = () => (
    <View style={styles.listHeaderSection}>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Produk</Text>
          <Text style={styles.statValue}>{stats.count} Item</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Kategori</Text>
          <Text style={styles.statValue}>{stats.categoryCount}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Rata-rata</Text>
          <Text style={styles.statValue}>{formatPrice(stats.avgPrice)}</Text>
        </View>
      </View>

      <View style={styles.toolbarRow}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nama, deskripsi, atau kategori..."
            placeholderTextColor={PALETTE.placeholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearSearchBtn}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.clearSearchText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.sortRow}>
          {SORT_OPTIONS.map((option) => {
            const active = sortBy === option.key;
            return (
              <TouchableOpacity
                key={option.key}
                style={[styles.sortChip, active && styles.sortChipActive]}
                onPress={() => setSortBy(option.key)}
              >
                <Text
                  style={[
                    styles.sortChipText,
                    active && styles.sortChipTextActive,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScroll}
      >
        {availableCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  active && styles.filterChipTextActive,
                ]}
              >
                {cat === 'all' ? 'Semua Produk' : cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.resultBar}>
        <Text style={styles.resultCountText}>
          Menampilkan {filteredProducts.length} dari {products.length} produk
        </Text>
        {hasActiveFilters && (
          <TouchableOpacity onPress={resetFilters}>
            <Text style={styles.btnEditText}>Reset Filter</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.topNav}>
        <View
          style={[styles.topNavInner, { paddingHorizontal: horizontalPadding }]}
        >
          <View style={styles.brandGroup}>
            <View style={styles.brandMark}>
              <Text style={styles.brandMarkText}>KP</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.brandTitle} numberOfLines={1}>
                Katalog Produk
              </Text>
              <Text style={styles.brandSubtitle} numberOfLines={1}>
                Manajemen etalase & inventaris toko
              </Text>
            </View>
          </View>

          <View style={styles.navActions}>
            <TouchableOpacity
              style={styles.btnIconSecondary}
              onPress={() => fetchProducts(undefined, true)}
              disabled={loading || refreshing}
            >
              <Text style={styles.btnIconSecondaryText}>
                {refreshing ? '...' : 'Muat Ulang'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btnAddPrimary}
              onPress={openCreateModal}
            >
              <Text style={styles.btnAddPrimaryText}>+ Tambah</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View
        style={[styles.pageWrapper, { paddingHorizontal: horizontalPadding }]}
      >
        {flash && (
          <View style={styles.flashWrap}>
            <View
              style={[
                styles.flashBar,
                flash.type === 'error' ? styles.flashError : styles.flashSuccess,
              ]}
            >
              <View
                style={[
                  styles.flashDot,
                  {
                    backgroundColor:
                      flash.type === 'error' ? PALETTE.danger : PALETTE.success,
                  },
                ]}
              />
              <Text
                style={[
                  styles.flashText,
                  {
                    color:
                      flash.type === 'error'
                        ? PALETTE.dangerText
                        : PALETTE.successText,
                  },
                ]}
              >
                {flash.text}
              </Text>
              <TouchableOpacity
                style={styles.flashCloseBtn}
                onPress={() => setFlash(null)}
              >
                <Text
                  style={[
                    styles.flashClose,
                    {
                      color:
                        flash.type === 'error'
                          ? PALETTE.danger
                          : PALETTE.success,
                    },
                  ]}
                >
                  ✕
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {loading && (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color={PALETTE.primary} />
            <Text style={styles.loaderText}>Memuat katalog produk...</Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.errorBox}>
            <View style={styles.errorBadge}>
              <Text style={styles.errorBadgeText}>Gagal Memuat Data</Text>
            </View>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              style={styles.btnRetry}
              onPress={() => fetchProducts()}
            >
              <Text style={styles.btnText}>Coba Lagi</Text>
            </TouchableOpacity>
          </View>
        )}

        {!loading && !error && (
          <FlatList
            key={`catalog-grid-${numColumns}`}
            data={filteredProducts}
            numColumns={numColumns}
            keyExtractor={(item) => String(item.id)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            columnWrapperStyle={numColumns > 1 ? styles.columnRow : undefined}
            ListHeaderComponent={renderListHeader()}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => fetchProducts(undefined, true)}
                tintColor={PALETTE.primary}
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyTitle}>
                  {hasActiveFilters
                    ? 'Produk tidak ditemukan'
                    : 'Belum ada produk'}
                </Text>
                <Text style={styles.emptySub}>
                  {hasActiveFilters
                    ? 'Coba ubah kata kunci pencarian atau filter kategori yang dipilih.'
                    : 'Tambahkan produk pertama Anda ke katalog sekarang.'}
                </Text>
                <TouchableOpacity
                  style={styles.btnEmptyAction}
                  onPress={hasActiveFilters ? resetFilters : openCreateModal}
                >
                  <Text style={styles.btnText}>
                    {hasActiveFilters ? 'Reset Filter' : '+ Tambah Produk'}
                  </Text>
                </TouchableOpacity>
              </View>
            }
            renderItem={({ item }) => (
              <View style={numColumns === 1 ? styles.singleColumnWrap : undefined}>
                <ProductCard
                  item={item}
                  width={cardWidth}
                  isEditing={editingId === item.id}
                  onPress={setDetailProduct}
                  onEdit={startEdit}
                  onDelete={setDeleteTarget}
                />
              </View>
            )}
          />
        )}
      </View>

      <ProductFormModal
        visible={formVisible}
        editingId={editingId}
        title={title}
        price={price}
        category={category}
        image={image}
        description={description}
        defaultImage={DEFAULT_IMAGE}
        submitting={submitting}
        onChangeTitle={setTitle}
        onChangePrice={setPrice}
        onChangeCategory={setCategory}
        onChangeImage={setImage}
        onChangeDescription={setDescription}
        onSave={handleSave}
        onClose={closeFormModal}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onEdit={startEdit}
        onDelete={setDeleteTarget}
      />

      <DeleteConfirmModal
        product={deleteTarget}
        deleting={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </SafeAreaView>
  );
}
