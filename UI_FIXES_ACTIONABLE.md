# Actionable UI Fixes - Immediate Execution List

## 🚨 TOP 10 FILES TO FIX (Highest Impact)

---

### FILE 1: auth/register/seller-wizard.tsx
**Issues Count:** 120+ hardcoded values

**Critical Fixes Needed:**

| Line | Current | Fix |
|------|---------|-----|
| 492 | `fontSize: 18` | `fontSize: theme.typography.fontSize.lg` |
| 520 | `fontSize: 10` | `fontSize: theme.typography.fontSize.xs` |
| 557 | `fontSize: 24` | `fontSize: theme.typography.fontSize['2xl']` |
| 542 | `borderRadius: 2` | `borderRadius: theme.borderRadius.sm` |
| 547 | `borderRadius: 2` | `borderRadius: theme.borderRadius.sm` |
| 593 | `borderRadius: 20` | `borderRadius: theme.borderRadius.xl` |
| 610 | `borderRadius: 12` | `borderRadius: theme.borderRadius.md` |

**Colors to Replace (80+ occurrences):**
- All `#4CAF50` → `theme.colors.status.success`
- All `#666` → `theme.colors.text.secondary`
- All `#999` → `theme.colors.text.light`
- All `#FFF` → `theme.colors.background.primary`

---

### FILE 2: product/create/wizard.tsx
**Issues Count:** 100+ hardcoded values

**Critical Fixes:**
- 14 hardcoded fontSizes
- 20 hardcoded colors
- 15 hardcoded borderRadius

**Pattern:** Same as seller-wizard.tsx

---

### FILE 3: setup/store-wizard.tsx
**Issues Count:** 90+ hardcoded values

**Critical Fixes:**
```tsx
// Line 754: borderRadius: 2 → theme.borderRadius.sm
// Line 761: borderRadius: 2 → theme.borderRadius.sm
// Line 776: borderRadius: 24 → theme.borderRadius.xl
// Line 805: fontSize: theme.typography.fontSize.base (✅ Already correct)
```

---

### FILE 4: order/[id]/invoice.tsx
**Issues Count:** 80+ hardcoded values

**Sample Fixes:**
```tsx
// Line 191: fontSize: 12 → fontSize: theme.typography.fontSize.xs
// Line 296: fontSize: 24 → fontSize: theme.typography.fontSize['2xl']
// Line 308: borderRadius: 16 → borderRadius: theme.borderRadius.lg
// Line 191: '#4CAF50' → theme.colors.status.success
// Line 191: '#FF9800' → theme.colors.status.warning
```

---

### FILE 5: store/edit.tsx
**Issues Count:** 75+ hardcoded values

**Key Fixes:**
- Replace all hardcoded fontSizes
- Replace all hardcoded colors in gallery section
- Standardize card padding

---

## 🔧 AUTOMATED FIX COMMANDS

### Command 1: Fix Common Colors
```bash
# Replace #4CAF50
grep -rl "#4CAF50" app/ --include="*.tsx" | xargs sed -i '' 's/#4CAF50/theme.colors.status.success/g'

# Replace #666 and #666666
grep -rl "#666" app/ --include="*.tsx" | xargs sed -i '' 's/#666/theme.colors.text.secondary/g'

# Replace #999 and #999999
grep -rl "#999" app/ --include="*.tsx" | xargs sed -i '' 's/#999/theme.colors.text.light/g'

# Replace #FFF and #FFFFFF
grep -rl "#FFF" app/ --include="*.tsx" | xargs sed -i '' 's/#FFF/theme.colors.background.primary/g'
grep -rl "#FFFFFF" app/ --include="*.tsx" | xargs sed -i '' 's/#FFFFFF/theme.colors.background.primary/g'
```

### Command 2: Fix Common Spacing
```bash
# padding: 16 → padding: theme.spacing.md
grep -rl "padding: 16," app/ --include="*.tsx" | xargs sed -i '' 's/padding: 16,/padding: theme.spacing.md,/g'

# margin: 16 → margin: theme.spacing.md
grep -rl "margin: 16," app/ --include="*.tsx" | xargs sed -i '' 's/margin: 16,/margin: theme.spacing.md,/g'
```

### Command 3: Fix Common Border Radius
```bash
# borderRadius: 8 → theme.borderRadius.sm
grep -rl "borderRadius: 8," app/ --include="*.tsx" | xargs sed -i '' 's/borderRadius: 8,/borderRadius: theme.borderRadius.sm,/g'

# borderRadius: 12 → theme.borderRadius.md
grep -rl "borderRadius: 12," app/ --include="*.tsx" | xargs sed -i '' 's/borderRadius: 12,/borderRadius: theme.borderRadius.md,/g'

# borderRadius: 16 → theme.borderRadius.lg
grep -rl "borderRadius: 16," app/ --include="*.tsx" | xargs sed -i '' 's/borderRadius: 16,/borderRadius: theme.borderRadius.lg,/g'

# borderRadius: 20 → theme.borderRadius.xl
grep -rl "borderRadius: 20," app/ --include="*.tsx" | xargs sed -i '' 's/borderRadius: 20,/borderRadius: theme.borderRadius.xl,/g'
```

---

## 📱 COMPONENT STANDARDIZATION

### Button Standard
```tsx
// CORRECT Button Style
const buttonStyles = StyleSheet.create({
  primary: {
    height: 48,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.status.success,
  },
  text: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.background.primary,
  }
});
```

### Input Standard
```tsx
// CORRECT Input Style
const inputStyles = StyleSheet.create({
  container: {
    height: 48,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
    backgroundColor: theme.colors.background.secondary,
  },
  text: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
  placeholder: {
    color: theme.colors.text.light,
  }
});
```

### Card Standard
```tsx
// CORRECT Card Style
const cardStyles = StyleSheet.create({
  container: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.card,
  }
});
```

---

## ⚡ IMMEDIATE FIX CHECKLIST

### Hour 1: Critical Colors
- [ ] Fix all `#4CAF50` → `theme.colors.status.success`
- [ ] Fix all `#666` → `theme.colors.text.secondary`
- [ ] Fix all `#999` → `theme.colors.text.light`
- [ ] Fix all `#FFF` → `theme.colors.background.primary`

### Hour 2: Critical Spacing
- [ ] Fix all `padding: 16` → `theme.spacing.md`
- [ ] Fix all `margin: 16` → `theme.spacing.md`
- [ ] Fix all `padding: 12` → `theme.spacing.md`

### Hour 3: Critical Border Radius
- [ ] Fix all `borderRadius: 8` → `theme.borderRadius.sm`
- [ ] Fix all `borderRadius: 12` → `theme.borderRadius.md`
- [ ] Fix all `borderRadius: 16` → `theme.borderRadius.lg`

### Hour 4: Typography
- [ ] Fix all `fontSize: 14` → `theme.typography.fontSize.sm`
- [ ] Fix all `fontSize: 16` → `theme.typography.fontSize.base`
- [ ] Fix all `fontWeight: '600'` → `theme.typography.fontWeight.semibold`

---

## 📊 PROGRESS TRACKER

| File | Colors | Spacing | BorderRadius | FontSize | Status |
|------|--------|---------|--------------|----------|--------|
| auth/register/seller-wizard.tsx | 80 | 25 | 15 | 20 | ⬜ |
| product/create/wizard.tsx | 60 | 20 | 12 | 18 | ⬜ |
| setup/store-wizard.tsx | 50 | 18 | 10 | 15 | ⬜ |
| order/[id]/invoice.tsx | 40 | 15 | 8 | 12 | ⬜ |
| store/edit.tsx | 35 | 20 | 10 | 15 | ⬜ |
| products/bulk-operations.tsx | 30 | 18 | 12 | 10 | ⬜ |
| marketing/automated-campaigns.tsx | 28 | 15 | 10 | 12 | ⬜ |
| analytics/customer-behavior.tsx | 25 | 15 | 8 | 12 | ⬜ |
| rewards/loyalty-system.tsx | 25 | 14 | 9 | 10 | ⬜ |
| products/approval-workflow.tsx | 22 | 15 | 8 | 10 | ⬜ |

**Total: 395 colors, 175 spacing, 112 borderRadius, 134 fontSize = 816 fixes**

---

## ✅ VERIFICATION COMMAND

```bash
# Check remaining hardcoded values
echo "=== REMAINING HARDCODED VALUES ==="
echo "Colors #4CAF50:"
grep -r "#4CAF50" app/ --include="*.tsx" | wc -l

echo "Colors #666:"
grep -r "#666" app/ --include="*.tsx" | wc -l

echo "Spacing (padding/margin: [0-9]):"
grep -r "padding: [0-9]\|margin: [0-9]" app/ --include="*.tsx" | wc -l

echo "BorderRadius:"
grep -r "borderRadius: [0-9]" app/ --include="*.tsx" | wc -l

echo "FontSizes:"
grep -r "fontSize: [0-9]" app/ --include="*.tsx" | wc -l
```

---

**Start with FILE 1: auth/register/seller-wizard.tsx?**
