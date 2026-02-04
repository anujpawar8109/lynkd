/**
 * Home Screen - Dashboard for seller
 */
import React, { useCallback, useMemo, useState } from 'react';
import { 
  FlatList, 
  RefreshControl, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  View,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { theme } from '../../theme/appTheme';
import { Input } from '../../components/primary';
import { Text } from '../../components/common/Text';
import { PERIODS } from '../../constants';
import { useOrders } from '../../contexts/OrderContext';
import { RootStackParamList } from '../../navigation/types';
import { Haptics } from '../../services';

// Placeholder components
const HomeHeader: React.FC<any> = ({ onSearch, searchValue, notificationCount, onNotificationPress }) => (
  <View style={styles.header}>
    <View style={styles.searchRow}>
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search orders, customers..."
          leftIcon="search-outline"
          value={searchValue}
          onChangeText={onSearch}
          style={styles.searchInput}
        />
      </View>
      <TouchableOpacity style={styles.iconButton} onPress={onNotificationPress}>
        <Ionicons name="notifications-outline" size={24} color={theme.colors.text.primary} />
        {notificationCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notificationCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  </View>
);

const SummaryCard: React.FC<any> = ({ iconType, iconColor, title, value, change, variant }) => (
  <View style={[styles.summaryCard, variant === 'highlighted' && styles.summaryCardHighlighted]}>
    <Ionicons name={iconType} size={24} color={iconColor} />
    <Text style={styles.summaryTitle}>{title}</Text>
    <Text style={styles.summaryValue}>{value}</Text>
    {change && (
      <Text style={[styles.summaryChange, { color: change.isPositive ? theme.colors.status.success : theme.colors.status.error }]}>
        {change.isPositive ? '↑' : '↓'} {change.percentage}%
      </Text>
    )}
  </View>
);

const PeriodFilter: React.FC<any> = ({ periods, selectedPeriod, onPeriodChange }) => (
  <View style={styles.periodFilter}>
    {periods.map((period: string) => (
      <TouchableOpacity
        key={period}
        style={[
          styles.periodButton,
          selectedPeriod === period && styles.periodButtonActive
        ]}
        onPress={() => onPeriodChange(period)}
      >
        <Text style={[
          styles.periodButtonText,
          selectedPeriod === period && styles.periodButtonTextActive
        ]}>
          {period.charAt(0).toUpperCase() + period.slice(1)}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

const GraphSection: React.FC<any> = ({ title }) => (
  <View style={styles.graphSection}>
    <Text style={styles.graphTitle}>{title}</Text>
    <View style={styles.graphPlaceholder}>
      <Text style={styles.graphPlaceholderText}>Graph will be displayed here</Text>
    </View>
  </View>
);

const RecentOrdersSection: React.FC<any> = ({ orders, onOrderPress }) => (
  <View style={styles.recentOrdersSection}>
    {orders.map((order: any) => (
      <TouchableOpacity key={order.id} style={styles.orderItem} onPress={() => onOrderPress(order.orderId)}>
        <View style={styles.orderInfo}>
          <Text style={styles.orderCustomer}>{order.customerName}</Text>
          <Text style={styles.orderId}>{order.orderId}</Text>
        </View>
        <View style={styles.orderMeta}>
          <Text style={styles.orderAmount}>{order.amount}</Text>
          <Text style={[
            styles.orderStatus,
            { color: order.status === 'delivered' ? theme.colors.status.success : 
                     order.status === 'cancelled' ? theme.colors.status.error : 
                     theme.colors.status.warning }
          ]}>
            {order.status}
          </Text>
        </View>
      </TouchableOpacity>
    ))}
  </View>
);

interface QuickActionButtonProps {
  icon: string;
  label: string;
  onPress: () => void;
  color: string;
  count?: number;
}

const QuickActionButton: React.FC<QuickActionButtonProps> = ({ icon, label, onPress, color, count }) => (
  <TouchableOpacity style={styles.quickAction} onPress={onPress} activeOpacity={0.7}>
    <View style={[styles.quickActionIcon, { backgroundColor: `${color}20` }]}>
      <Ionicons name={icon} size={24} color={color} />
      {count !== undefined && count > 0 && (
        <View style={styles.quickActionBadge}>
          <Text style={styles.quickActionBadgeText}>{count > 9 ? '9+' : count}</Text>
        </View>
      )}
    </View>
    <Text style={styles.quickActionLabel}>{label}</Text>
  </TouchableOpacity>
);

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { orders, isLoading, refreshOrders, getPendingOrders } = useOrders();
  
  const [selectedPeriod, setSelectedPeriod] = useState<typeof PERIODS[number]>('today');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [notificationCount] = useState(3);

  // Generate summary data
  const summaryCards = useMemo(() => {
    const multiplier = selectedPeriod === 'today' ? 1 : selectedPeriod === 'week' ? 7 : 30;
    const totalOrders = orders.length * multiplier;
    const delivered = orders.filter((o: any) => o.status === 'delivered').length * multiplier;
    const pending = orders.filter((o: any) => ['new', 'accepted', 'preparing'].includes(o.status)).length;
    const revenue = orders.reduce((sum: number, o: any) => sum + (o.paymentAmount || 0), 0) * multiplier;
    
    return [
      { id: 1, iconType: 'cart-outline', iconColor: theme.colors.primary.purple, title: 'Total Orders', value: totalOrders.toString(), change: { percentage: 5.2, isPositive: true } },
      { id: 2, iconType: 'wallet-outline', iconColor: theme.colors.primary.darkPurple, title: 'Revenue', value: `₹${(revenue / 1000).toFixed(1)}K`, change: { percentage: 8.5, isPositive: true }, variant: 'highlighted' },
      { id: 3, iconType: 'person-outline', iconColor: theme.colors.primary.orange, title: 'Pending', value: pending.toString(), change: { percentage: 2.1, isPositive: false } },
      { id: 4, iconType: 'bicycle-outline', iconColor: theme.colors.status.info, title: 'Delivered', value: delivered.toString(), change: { percentage: 5.4, isPositive: true } },
    ];
  }, [orders, selectedPeriod]);

  const recentOrders = useMemo(() => {
    return [...orders]
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map((order: any) => ({
        id: order.id,
        customerName: order.customer?.name || 'Unknown',
        orderId: order.orderId,
        amount: `₹${(order.paymentAmount || 0).toFixed(2)}`,
        status: order.status,
      }));
  }, [orders]);

  const pendingCount = useMemo(() => getPendingOrders().length, [getPendingOrders]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshOrders();
    setRefreshing(false);
  }, [refreshOrders]);

  const handleOrderPress = useCallback((orderId: string) => {
    navigation.navigate('OrderTracking', { orderId });
  }, [navigation]);

  const handleNotificationPress = useCallback(() => {
    navigation.navigate('PushCenter');
  }, [navigation]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <HomeHeader 
        onSearch={setSearchQuery}
        searchValue={searchQuery}
        notificationCount={notificationCount}
        onNotificationPress={handleNotificationPress}
      />
      
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary.green]}
            tintColor={theme.colors.primary.green}
          />
        }
      >
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <QuickActionButton 
            icon="add-circle-outline" 
            label="New Product" 
            onPress={() => navigation.navigate('ProductCreateWizard')}
            color={theme.colors.primary.green}
          />
          <QuickActionButton 
            icon="cube-outline" 
            label="Inventory" 
            onPress={() => navigation.navigate('Store')}
            color={theme.colors.status.info}
          />
          <QuickActionButton 
            icon="bicycle-outline" 
            label="Deliveries" 
            count={pendingCount}
            onPress={() => navigation.navigate('Store')}
            color={theme.colors.primary.orange}
          />
          <QuickActionButton 
            icon="bar-chart-outline" 
            label="Reports" 
            onPress={() => navigation.navigate('AnalyticsDashboard')}
            color={theme.colors.primary.purple}
          />
        </View>

        {/* Period Filter */}
        <PeriodFilter
          periods={[...PERIODS]}
          selectedPeriod={selectedPeriod}
          onPeriodChange={(p: string) => setSelectedPeriod(p as typeof PERIODS[number])}
        />

        {/* Summary Cards */}
        <View style={styles.summaryGrid}>
          {summaryCards.map((card: any) => (
            <TouchableOpacity 
              key={card.id} 
              style={styles.summaryCardWrapper}
              activeOpacity={0.8}
            >
              <SummaryCard {...card} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Orders Graph */}
        <GraphSection title="Orders Overview" />

        {/* Recent Orders Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Orders</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Store')}>
            <Text style={styles.viewAllLink}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Orders List */}
        <RecentOrdersSection 
          orders={recentOrders}
          onOrderPress={handleOrderPress}
        />

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background.secondary 
  },
  header: {
    backgroundColor: theme.colors.background.secondary,
    padding: theme.spacing.md,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchContainer: {
    flex: 1,
  },
  searchInput: {
    marginBottom: 0,
  },
  iconButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.status.error,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: 'bold',
  },
  scroll: { 
    flex: 1 
  },
  content: { 
    padding: theme.spacing.md, 
    paddingBottom: theme.spacing.lg 
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xs,
  },
  quickAction: {
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.xs,
    position: 'relative',
  },
  quickActionBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: theme.colors.status.error,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.background.secondary,
  },
  quickActionBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFF',
  },
  quickActionLabel: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  periodFilter: {
    flexDirection: 'row',
    backgroundColor: theme.colors.background.tertiary,
    borderRadius: theme.borderRadius.full,
    padding: 4,
    marginBottom: theme.spacing.lg,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: theme.borderRadius.full,
  },
  periodButtonActive: {
    backgroundColor: '#FFF',
  },
  periodButtonText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
  },
  periodButtonTextActive: {
    color: theme.colors.text.primary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -theme.spacing.xs,
    marginBottom: theme.spacing.lg,
  },
  summaryCardWrapper: {
    width: '50%',
    padding: theme.spacing.xs,
  },
  summaryCard: {
    backgroundColor: '#FFF',
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  summaryCardHighlighted: {
    backgroundColor: theme.colors.primary.green,
  },
  summaryTitle: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    marginTop: theme.spacing.sm,
  },
  summaryValue: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginTop: theme.spacing.xs,
  },
  summaryChange: {
    fontSize: theme.typography.fontSize.xs,
    marginTop: theme.spacing.xs,
  },
  graphSection: {
    backgroundColor: '#FFF',
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  graphTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  },
  graphPlaceholder: {
    height: 200,
    backgroundColor: theme.colors.background.tertiary,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  graphPlaceholderText: {
    color: theme.colors.text.secondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },
  viewAllLink: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.primary.green,
    fontWeight: theme.typography.fontWeight.medium,
  },
  recentOrdersSection: {
    backgroundColor: '#FFF',
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  orderInfo: {
    flex: 1,
  },
  orderCustomer: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
  },
  orderId: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  orderMeta: {
    alignItems: 'flex-end',
  },
  orderAmount: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  },
  orderStatus: {
    fontSize: theme.typography.fontSize.xs,
    marginTop: 2,
    textTransform: 'capitalize',
  },
  bottomPadding: {
    height: theme.spacing.xxl,
  },
});
