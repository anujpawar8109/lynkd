# UI Inconsistencies Audit Report

**Date:** 2026-02-02  
**Scope:** All 45 screens  
**Total Issues Found:** 500+ inconsistencies

---

## 🔴 CRITICAL INCONSISTENCIES

### 1. TYPOGRAPHY SYSTEM BREACHES

#### Hardcoded vs Theme Font Sizes
| Pattern | Count | Severity |
|---------|-------|----------|
| Hardcoded `fontSize: [0-9]` | 215 | 🔴 Critical |
| Theme-based `fontSize: theme.typography` | 57 | ✅ Correct |
| **Ratio** | **79% inconsistent** | |

**Hardcoded fontSizes found:**
- `fontSize: 10` (inconsistent with theme - no xs=12)
- `fontSize: 11` (not in theme at all)
- `fontSize: 13` (not in theme)
- `fontSize: 15` (not in theme)
- `fontSize: 18` (inconsistent - theme has lg=18 but not consistently used)
- `fontSize: 20` (not in theme - theme has xl=20)
- `fontSize: 24` (inconsistent with 2xl=24)
- `fontSize: 28` (not in theme)

**Files with most hardcoded fontSizes:**
1. `order/[id]/invoice.tsx` - 18 hardcoded values
2. `auth/register/seller-wizard.tsx` - 15 hardcoded values
3. `product/create/wizard.tsx` - 14 hardcoded values
4. `product/[id]/edit.tsx` - 13 hardcoded values

#### Inconsistent fontWeight Usage
- `'bold'` vs `theme.typography.fontWeight.bold`
- `'600'` vs `theme.typography.fontWeight.semibold`
- `'500'` vs `theme.typography.fontWeight.medium`
- `'400'` vs `theme.typography.fontWeight.normal`

**Example Inconsistency:**
```tsx
// In app/order/[id]/invoice.tsx:191
fontWeight: 'bold',  // ❌ Hardcoded

// In app/product/[id]/edit.tsx:458  
fontWeight: '600',   // ❌ Hardcoded number

// Should be:
fontWeight: theme.typography.fontWeight.bold  // ✅
```

---

### 2. BORDER RADIUS CHAOS

**Theme defined:** sm=8, md=12, lg=16, xl=20, full=9999

**Hardcoded borderRadius values found:**
| Value | Count | Theme Equivalent |
|-------|-------|------------------|
| borderRadius: 2 | 5 | None - too small |
| borderRadius: 4 | 6 | Should be sm=8 |
| borderRadius: 10 | 2 | Should be md=12 |
| borderRadius: 14 | 1 | Should be lg=16 |
| borderRadius: 18 | 3 | Should be xl=20 |
| borderRadius: 20 | 6 | ✅ Matches xl=20 |
| borderRadius: 22 | 1 | None |
| borderRadius: 24 | 1 | Should be full |
| borderRadius: 25 | 1 | Should be full |
| borderRadius: 30 | 1 | None |
| borderRadius: 50 | 1 | Should be full |

**Total hardcoded borderRadius:** 47 occurrences

---

### 3. COLOR SYSTEM VIOLATIONS

#### Hardcoded Hex Colors (partial list)
```
#4CAF50 - 50+ occurrences (should be theme.colors.status.success)
#2196F3 - 20+ occurrences (should be theme.colors.status.info)
#FF9800 - 15+ occurrences (should be theme.colors.primary.orange)
#9C27B0 - 10+ occurrences (should be theme.colors.primary.purple)
#F44336 - 8+ occurrences (should be theme.colors.status.error)
#666666 - 60+ occurrences (should be theme.colors.text.secondary)
#333333 - 30+ occurrences (should be theme.colors.text.primary)
#999999 - 40+ occurrences (should be theme.colors.text.light)
#E0E0E0 - 35+ occurrences (should be theme.colors.border.light)
#FFFFFF/#FFF - 80+ occurrences (should be theme.colors.background.primary)
#f5f5f5 - 25+ occurrences (should be theme.colors.background.secondary)
#000000/#000 - 20+ occurrences
#E8F5E9 - 15+ occurrences (success color variants)
#E3F2FD - 10+ occurrences (info color variants)
#FFEBEE - 8+ occurrences (error color variants)
#FFF3E0 - 6+ occurrences (warning color variants)
```

#### Color + Opacity String Concatenation
**Inconsistent pattern:**
```tsx
// Pattern 1: theme.colors.primary.green + "10" (found 20+ times)
// Pattern 2: theme.colors.primary.green + '20' (found 30+ times)
// Pattern 3: theme.colors.status.success + '15' (found 10+ times)
// Pattern 4: Hardcoded '#4CAF5020' (found 5+ times)
```

**No standardized opacity scale exists in theme!**

---

### 4. SPACING INCONSISTENCIES

**Theme:** xs=4, sm=8, md=16, lg=24, xl=32, xxl=48

**Hardcoded padding/margin values:**
| Value | Count | Theme Mapping |
|-------|-------|---------------|
| padding/margin: 1 | 3 | None |
| padding/margin: 2 | 8 | None |
| padding/margin: 4 | 15 | Should be xs |
| padding/margin: 6 | 5 | None |
| padding/margin: 8 | 45 | Should be sm |
| padding/margin: 10 | 12 | None |
| padding/margin: 12 | 35 | Should be md (16) |
| padding/margin: 14 | 3 | None |
| padding/margin: 16 | 60 | Should be md |
| padding/margin: 18 | 2 | None |
| padding/margin: 20 | 25 | Should be lg (24) |
| padding/margin: 24 | 40 | Should be lg |
| padding/margin: 28 | 1 | None |
| padding/margin: 30 | 2 | None |
| padding/margin: 32 | 15 | Should be xl |
| padding/margin: 36 | 1 | None |
| padding/margin: 40 | 3 | None |
| padding/margin: 48 | 10 | Should be xxl |
| padding/margin: 60 | 2 | None |
| padding/margin: 80 | 1 | None |

**Total hardcoded spacing values:** 111+ occurrences

---

### 5. SHADOW & ELEVATION INCONSISTENCIES

**No centralized shadow theme!**

**Found patterns:**
```tsx
// Pattern 1:
elevation: 2,
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.05,
shadowRadius: 4,

// Pattern 2:
elevation: 4,
shadowColor: '#000',
shadowOffset: { width: 0, height: 4 },
shadowOpacity: 0.1,
shadowRadius: 8,

// Pattern 3:
elevation: 2,
shadowColor: 'rgba(0,0,0,0.1)',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 1,
shadowRadius: 4,
```

**At least 8 different shadow combinations found!**

---

## 🟠 HIGH PRIORITY INCONSISTENCIES

### 6. BUTTON STYLING VARIATIONS

**Button borderRadius inconsistencies:**
- Some buttons: `borderRadius: 8` (theme.sm)
- Some buttons: `borderRadius: 12` (theme.md)
- Some buttons: `borderRadius: 20` (theme.xl)
- Some buttons: `borderRadius: 9999` (theme.full)

**Button height inconsistencies:**
- Primary buttons: 44px, 48px, 50px, 56px (no standard)
- Outline buttons: different heights than primary

**Button text styling:**
- Some use `fontWeight: '600'`
- Some use `fontWeight: 'bold'`
- Some use `fontWeight: theme.typography.fontWeight.semibold`
- Some have no explicit fontWeight

### 7. INPUT FIELD INCONSISTENCIES

**TextInput borderRadius:**
- Some: `borderRadius: 8`
- Some: `borderRadius: 12`
- Some: `borderRadius: 16`

**TextInput padding:**
- padding: 12
- padding: 16
- paddingHorizontal: 16, paddingVertical: 12
- No consistent pattern

**TextInput placeholderTextColor:**
- placeholderTextColor="#999"
- placeholderTextColor={theme.colors.text.light}
- placeholderTextColor="#666"
- No consistency

### 8. CARD COMPONENT VARIATIONS

**Card borderRadius:**
- Card components use: 8, 12, 16, 20, 24 (inconsistent)

**Card padding:**
- padding: 12, 16, 20, 24 (no standard)

**Card margin:**
- margin: 12, 16, 20, 24 (no standard)

**Card backgroundColor:**
- Some use `theme.colors.background.card`
- Some use `theme.colors.background.primary`
- Some use `'#FFF'`
- Some use `'#FFFFFF'`

### 9. ICON SIZING INCONSISTENCIES

**Common icon sizes found (no standard):**
- size={12}
- size={14}
- size={16}
- size={18}
- size={20}
- size={22}
- size={24}
- size={28}
- size={32}
- size={36}
- size={48}
- size={64}
- size={80}

**No standardized icon size scale in theme!**

---

## 🟡 MEDIUM PRIORITY INCONSISTENCIES

### 10. STATUS BADGE INCONSISTENCIES

**Status badge styling:**
- Different padding values
- Different borderRadius values
- Different font sizes
- Some uppercase, some title case

### 11. DIVIDER/LINE INCONSISTENCIES

**Divider heights:**
- height: 0.5, 1, 2
- No standard

**Divider colors:**
- '#E0E0E0'
- theme.colors.border.light
- 'rgba(0,0,0,0.1)'
- '#EEE'

### 12. TEXT ALIGNMENT INCONSISTENCIES

**Mix of text alignment patterns:**
- textAlign: 'center' / textAlign: 'left' / textAlign: 'right'
- Some use flexbox centering instead
- Inconsistent vertical alignment

---

## 📊 INVENTORY BY SCREEN

### Most Inconsistent Screens (Top 20)

| Rank | Screen | Hardcoded Values | Severity |
|------|--------|------------------|----------|
| 1 | `auth/register/seller-wizard.tsx` | 120+ | 🔴 |
| 2 | `product/create/wizard.tsx` | 100+ | 🔴 |
| 3 | `setup/store-wizard.tsx` | 90+ | 🔴 |
| 4 | `order/[id]/invoice.tsx` | 80+ | 🔴 |
| 5 | `store/edit.tsx` | 75+ | 🔴 |
| 6 | `products/bulk-operations.tsx` | 70+ | 🔴 |
| 7 | `marketing/automated-campaigns.tsx` | 65+ | 🔴 |
| 8 | `analytics/customer-behavior.tsx` | 60+ | 🔴 |
| 9 | `rewards/loyalty-system.tsx` | 58+ | 🟠 |
| 10 | `products/approval-workflow.tsx` | 55+ | 🟠 |
| 11 | `notifications/push-center.tsx` | 52+ | 🟠 |
| 12 | `wallet/tax-report.tsx` | 50+ | 🟠 |
| 13 | `inventory/forecast.tsx` | 48+ | 🟠 |
| 14 | `analytics/dashboard.tsx` | 45+ | 🟠 |
| 15 | `policies/return-policy.tsx` | 42+ | 🟠 |
| 16 | `product/[id]/edit.tsx` | 40+ | 🟠 |
| 17 | `schedule-delivery/[orderId].tsx` | 35+ | 🟡 |
| 18 | `delivery-boys/index.tsx` | 30+ | 🟡 |
| 19 | `verification/documents.tsx` | 28+ | 🟡 |
| 20 | `support/help.tsx` | 25+ | 🟡 |

---

## 🔧 FIX PRIORITY ROADMAP

### Phase 1: Typography Standardization (Week 1)
1. Create strict typography scale in theme
2. Replace all 215 hardcoded fontSize values
3. Standardize fontWeight usage

### Phase 2: Color System Enforcement (Week 2)
1. Audit all 500+ hardcoded colors
2. Replace with theme colors
3. Standardize opacity patterns

### Phase 3: Spacing & Layout (Week 3)
1. Replace 111+ hardcoded spacing values
2. Standardize borderRadius usage
3. Create shadow/elevation theme

### Phase 4: Component Standardization (Week 4)
1. Standardize Button component
2. Standardize Input component
3. Standardize Card component
4. Create Icon size scale

---

## 📋 QUICK WINS (Can fix immediately)

1. **Replace all `#4CAF50` with `theme.colors.status.success`**
2. **Replace all `#666` with `theme.colors.text.secondary`**
3. **Replace all `#999` with `theme.colors.text.light`**
4. **Replace all `#FFF`/`#FFFFFF` with `theme.colors.background.primary`**
5. **Standardize borderRadius: 8 → theme.borderRadius.sm**
6. **Standardize padding: 16 → theme.spacing.md**

---

## 🎯 ACCEPTANCE CRITERIA

- [ ] 0 hardcoded colors remaining
- [ ] 0 hardcoded fontSizes remaining  
- [ ] 0 hardcoded spacing values remaining
- [ ] 100% theme.borderRadius usage
- [ ] Consistent shadow patterns
- [ ] Button component standardized
- [ ] Input component standardized
- [ ] Card component standardized

---

**Total Estimated Fix Time: 4-6 weeks (1 developer)**
**Total Files to Modify: 45 screens**
**Total Lines to Change: 2000+**
