import { Platform, StyleSheet } from 'react-native';

export const PALETTE = {
  bg: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  ink: '#0F172A',
  inkSecondary: '#475569',
  inkMuted: '#64748B',
  placeholder: '#94A3B8',
  primary: '#4F46E5',
  primaryLight: '#EEF2FF',
  primaryBorder: '#C7D2FE',
  price: '#0F172A',
  success: '#059669',
  successBg: '#ECFDF5',
  successBorder: '#A7F3D0',
  successText: '#065F46',
  danger: '#DC2626',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FECACA',
  dangerText: '#991B1B',
  warning: '#D97706',
  warningBg: '#FFFBEB',
  warningBorder: '#FDE68A',
} as const;

export const CATEGORIES = [
  'electronics',
  'jewelery',
  "men's clothing",
  "women's clothing",
] as const;

interface CategoryBadgeStyle {
  bg: string;
  text: string;
  border: string;
}

const CATEGORY_STYLE_MAP: Record<string, CategoryBadgeStyle> = {
  electronics: { bg: '#EEF2FF', text: '#4338CA', border: '#C7D2FE' },
  jewelery: { bg: '#FFFBEB', text: '#B45309', border: '#FDE68A' },
  "men's clothing": { bg: '#E0F2FE', text: '#0369A1', border: '#BAE6FD' },
  "women's clothing": { bg: '#FCE7F3', text: '#BE185D', border: '#FBCFE8' },
};

const DEFAULT_CATEGORY_STYLE: CategoryBadgeStyle = {
  bg: '#F1F5F9',
  text: '#475569',
  border: '#E2E8F0',
};

/** Returns color tokens for a product category badge. */
export function getCategoryStyle(category: string): CategoryBadgeStyle {
  return CATEGORY_STYLE_MAP[category.toLowerCase()] ?? DEFAULT_CATEGORY_STYLE;
}

/** Formats a numeric price as USD with two decimal places. */
export function formatPrice(price: number): string {
  return `$${price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
  android: {
    elevation: 2,
  },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 14,
  },
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: PALETTE.bg,
  },
  pageWrapper: {
    flex: 1,
    width: '100%',
    maxWidth: 1140,
    alignSelf: 'center',
  },
  topNav: {
    backgroundColor: PALETTE.surface,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.border,
  },
  topNavInner: {
    width: '100%',
    maxWidth: 1140,
    alignSelf: 'center',
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    minWidth: 0,
  },
  brandMark: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: PALETTE.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: PALETTE.ink,
    letterSpacing: -0.4,
  },
  brandSubtitle: {
    fontSize: 12,
    color: PALETTE.inkMuted,
    marginTop: 1,
  },
  navActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  btnIconSecondary: {
    height: 40,
    paddingHorizontal: 13,
    borderRadius: 10,
    backgroundColor: PALETTE.surfaceMuted,
    borderWidth: 1,
    borderColor: PALETTE.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnIconSecondaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: PALETTE.inkSecondary,
  },
  btnAddPrimary: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: PALETTE.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  btnAddPrimaryText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '700',
  },

  flashWrap: {
    paddingTop: 12,
  },
  flashBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  flashSuccess: {
    backgroundColor: PALETTE.successBg,
    borderColor: PALETTE.successBorder,
  },
  flashError: {
    backgroundColor: PALETTE.dangerBg,
    borderColor: PALETTE.dangerBorder,
  },
  flashDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  flashText: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  flashCloseBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 6,
  },
  flashClose: {
    fontSize: 13,
    fontWeight: '700',
  },

  listHeaderSection: {
    paddingTop: 16,
    paddingBottom: 14,
    gap: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: PALETTE.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PALETTE.border,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  statLabel: {
    fontSize: 11.5,
    fontWeight: '600',
    color: PALETTE.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: PALETTE.ink,
    marginTop: 4,
    letterSpacing: -0.3,
  },

  toolbarRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    alignItems: 'center',
  },
  searchBox: {
    flex: 1,
    minWidth: 220,
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PALETTE.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PALETTE.border,
    paddingHorizontal: 12,
  },
  searchIcon: {
    fontSize: 14,
    color: PALETTE.inkMuted,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: PALETTE.ink,
    paddingVertical: 0,
  },
  clearSearchBtn: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  clearSearchText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: PALETTE.inkMuted,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sortChip: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: PALETTE.surface,
    borderWidth: 1,
    borderColor: PALETTE.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sortChipActive: {
    backgroundColor: PALETTE.ink,
    borderColor: PALETTE.ink,
  },
  sortChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: PALETTE.inkSecondary,
  },
  sortChipTextActive: {
    color: '#FFFFFF',
  },

  filterScroll: {
    gap: 8,
    paddingVertical: 2,
  },
  filterChip: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: PALETTE.surface,
    borderWidth: 1,
    borderColor: PALETTE.border,
  },
  filterChipActive: {
    backgroundColor: PALETTE.primaryLight,
    borderColor: PALETTE.primaryBorder,
  },
  filterChipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: PALETTE.inkSecondary,
    textTransform: 'capitalize',
  },
  filterChipTextActive: {
    color: PALETTE.primary,
    fontWeight: '700',
  },

  resultBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultCountText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: PALETTE.inkMuted,
  },

  listContent: {
    paddingBottom: 32,
  },
  columnRow: {
    gap: 16,
    marginBottom: 16,
  },
  singleColumnWrap: {
    marginBottom: 14,
  },

  card: {
    backgroundColor: PALETTE.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: PALETTE.border,
    overflow: 'hidden',
    ...cardShadow,
  },
  cardActiveEdit: {
    borderColor: PALETTE.primary,
    borderWidth: 1.5,
  },
  cardImageStage: {
    height: 170,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.surfaceMuted,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardFloatingTop: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  categoryPill: {
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: 999,
    borderWidth: 1,
    maxWidth: '68%',
  },
  categoryPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: PALETTE.warningBg,
    borderWidth: 1,
    borderColor: PALETTE.warningBorder,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 999,
  },
  ratingStar: {
    fontSize: 11,
    color: PALETTE.warning,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
  newPill: {
    backgroundColor: PALETTE.successBg,
    borderWidth: 1,
    borderColor: PALETTE.successBorder,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 999,
  },
  newPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: PALETTE.successText,
  },
  cardBodyBox: {
    padding: 14,
    flex: 1,
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: PALETTE.ink,
    lineHeight: 20,
    marginBottom: 5,
    minHeight: 40,
  },
  cardDesc: {
    fontSize: 12.5,
    color: PALETTE.inkMuted,
    lineHeight: 18,
    marginBottom: 12,
    minHeight: 36,
  },
  cardPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cardPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: PALETTE.price,
    letterSpacing: -0.3,
  },
  cardReviewCount: {
    fontSize: 11.5,
    color: PALETTE.inkMuted,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: PALETTE.surfaceMuted,
  },
  btnEdit: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: PALETTE.primaryLight,
    borderWidth: 1,
    borderColor: PALETTE.primaryBorder,
    alignItems: 'center',
  },
  btnEditText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: PALETTE.primary,
  },
  btnDelete: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    backgroundColor: PALETTE.dangerBg,
    borderWidth: 1,
    borderColor: PALETTE.dangerBorder,
    alignItems: 'center',
  },
  btnDeleteText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: PALETTE.danger,
  },

  loaderBox: {
    paddingVertical: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '600',
    color: PALETTE.inkSecondary,
  },
  errorBox: {
    backgroundColor: PALETTE.surface,
    borderWidth: 1,
    borderColor: PALETTE.dangerBorder,
    padding: 28,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  errorBadge: {
    backgroundColor: PALETTE.dangerBg,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginBottom: 10,
  },
  errorBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: PALETTE.danger,
  },
  errorText: {
    color: PALETTE.ink,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  btnRetry: {
    backgroundColor: PALETTE.ink,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 16,
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13.5,
  },
  emptyBox: {
    backgroundColor: PALETTE.surface,
    borderWidth: 1,
    borderColor: PALETTE.border,
    borderRadius: 16,
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: PALETTE.ink,
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 13,
    color: PALETTE.inkMuted,
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 320,
  },
  btnEmptyAction: {
    marginTop: 16,
    backgroundColor: PALETTE.ink,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.52)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalCard: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '90%',
    backgroundColor: PALETTE.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: PALETTE.border,
    overflow: 'hidden',
    ...cardShadow,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: PALETTE.border,
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  modalTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: PALETTE.ink,
  },
  modeBadge: {
    backgroundColor: PALETTE.primaryLight,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  modeBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: PALETTE.primary,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: PALETTE.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    fontSize: 14,
    fontWeight: '700',
    color: PALETTE.inkSecondary,
  },
  modalBody: {
    padding: 20,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: PALETTE.inkSecondary,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: PALETTE.borderStrong,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: PALETTE.bg,
    fontSize: 13.5,
    color: PALETTE.ink,
  },
  inputMultiline: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  categoryOptionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryOptionChip: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: PALETTE.border,
    backgroundColor: PALETTE.surfaceMuted,
  },
  categoryOptionChipActive: {
    backgroundColor: PALETTE.primaryLight,
    borderColor: PALETTE.primary,
  },
  categoryOptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: PALETTE.inkSecondary,
    textTransform: 'capitalize',
  },
  categoryOptionTextActive: {
    color: PALETTE.primary,
    fontWeight: '700',
  },
  imagePreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  imagePreviewThumb: {
    width: 52,
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: PALETTE.border,
    backgroundColor: '#FFFFFF',
    padding: 4,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: PALETTE.border,
    backgroundColor: PALETTE.bg,
  },
  btnCancel: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: PALETTE.surface,
    borderWidth: 1,
    borderColor: PALETTE.borderStrong,
    alignItems: 'center',
  },
  btnCancelText: {
    color: PALETTE.inkSecondary,
    fontWeight: '700',
    fontSize: 13.5,
  },
  btnPrimary: {
    flex: 2,
    backgroundColor: PALETTE.ink,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimaryEdit: {
    backgroundColor: PALETTE.primary,
  },
  btnDangerSolid: {
    flex: 1,
    backgroundColor: PALETTE.danger,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.5,
  },

  detailImageBox: {
    height: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: PALETTE.border,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailImage: {
    width: '100%',
    height: '100%',
  },
  detailMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  detailTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: PALETTE.ink,
    lineHeight: 24,
    marginBottom: 8,
  },
  detailPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: PALETTE.primary,
    marginBottom: 12,
  },
  detailDescLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: PALETTE.inkMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  detailDesc: {
    fontSize: 13.5,
    color: PALETTE.inkSecondary,
    lineHeight: 21,
  },

  confirmCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: PALETTE.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: PALETTE.border,
    padding: 22,
    ...cardShadow,
  },
  confirmTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: PALETTE.ink,
    marginBottom: 8,
  },
  confirmMessage: {
    fontSize: 13.5,
    color: PALETTE.inkSecondary,
    lineHeight: 20,
    marginBottom: 18,
  },
  confirmProductName: {
    fontWeight: '700',
    color: PALETTE.ink,
  },
  confirmBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
});

export default styles;
