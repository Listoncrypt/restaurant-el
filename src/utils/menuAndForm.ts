import type { MenuCategory, MenuCategoryId } from '../data/restaurantData';

export type ActiveMenuFilter = 'all' | MenuCategoryId;

export interface ContactFormValues {
  name: string;
  phone: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function filterMenuCategories(
  categories: MenuCategory[],
  activeFilter: ActiveMenuFilter,
  query = ''
): MenuCategory[] {
  const normalizedQuery = query.trim().toLowerCase();

  const scopedCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter((category) => category.id === activeFilter);

  if (!normalizedQuery) {
    return scopedCategories;
  }

  return scopedCategories
    .map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.description?.toLowerCase().includes(normalizedQuery) ||
          (item.note && item.note.toLowerCase().includes(normalizedQuery))
      ),
    }))
    .filter((category) => category.items.length > 0);
}

export function getCategoryItemCount(
  categories: MenuCategory[],
  categoryId: ActiveMenuFilter
): number {
  if (categoryId === 'all') {
    return categories.reduce((sum, category) => sum + category.items.length, 0);
  }
  const match = categories.find((category) => category.id === categoryId);
  return match ? match.items.length : 0;
}

export function validateContactForm(
  values: ContactFormValues
): { isValid: boolean; errors: ContactFormErrors } {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.message.trim() || values.message.trim().length < 5) {
    errors.message = 'Please enter a short message (at least 5 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface SectionPosition {
  id: string;
  top: number;
}

export function getActiveSectionFromPositions(
  positions: SectionPosition[],
  offsetThreshold: number,
  fallbackId: string
): string {
  let active = fallbackId;
  for (const section of positions) {
    if (section.top <= offsetThreshold) {
      active = section.id;
    }
  }
  return active;
}

export function getScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? 'auto' : 'smooth';
}
