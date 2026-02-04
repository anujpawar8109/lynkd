/**
 * Root Navigator - Main app navigation
 * Replaces expo-router Stack
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';

import { RootStackParamList } from './types';
import MainTabNavigator from './MainTabNavigator';

// Import all screens (will be created next)
import ProductDetailsScreen from '../screens/products/ProductDetailsScreen';
import ProductEditScreen from '../screens/products/ProductEditScreen';
import ProductCreateWizardScreen from '../screens/products/ProductCreateWizardScreen';

import OrderTrackingScreen from '../screens/orders/OrderTrackingScreen';
import ScheduleDeliveryScreen from '../screens/orders/ScheduleDeliveryScreen';
import OrdersListScreen from '../screens/orders/OrdersListScreen';
import OrderDetailsScreen from '../screens/orders/OrderDetailsScreen';
import OrderCommunicationScreen from '../screens/orders/OrderCommunicationScreen';
import OrderDeliveryOTPScreen from '../screens/orders/OrderDeliveryOTPScreen';
import OrderInvoiceScreen from '../screens/orders/OrderInvoiceScreen';

import DeliveryScreen from '../screens/delivery/DeliveryScreen';
import DeliveryBoysScreen from '../screens/delivery/DeliveryBoysScreen';
import AddDeliveryBoyScreen from '../screens/delivery/AddDeliveryBoyScreen';

import WalletScreen from '../screens/wallet/WalletScreen';
import WalletPayoutScreen from '../screens/wallet/WalletPayoutScreen';
import TaxReportScreen from '../screens/wallet/TaxReportScreen';

import AnalyticsDashboardScreen from '../screens/analytics/AnalyticsDashboardScreen';
import SalesAnalyticsScreen from '../screens/analytics/SalesAnalyticsScreen';
import ProductsAnalyticsScreen from '../screens/analytics/ProductsAnalyticsScreen';
import CustomersAnalyticsScreen from '../screens/analytics/CustomersAnalyticsScreen';
import CustomerBehaviorScreen from '../screens/analytics/CustomerBehaviorScreen';
import CustomerSegmentationScreen from '../screens/analytics/CustomerSegmentationScreen';

import LowStockAlertsScreen from '../screens/settings/LowStockAlertsScreen';
import WorkingHoursScreen from '../screens/settings/WorkingHoursScreen';
import PushCenterScreen from '../screens/settings/PushCenterScreen';

import BulkOperationsScreen from '../screens/products/BulkOperationsScreen';
import ApprovalWorkflowScreen from '../screens/products/ApprovalWorkflowScreen';
import DynamicPricingScreen from '../screens/products/DynamicPricingScreen';
import InventoryForecastScreen from '../screens/products/InventoryForecastScreen';

import AutomatedCampaignsScreen from '../screens/marketing/AutomatedCampaignsScreen';
import LoyaltySystemScreen from '../screens/marketing/LoyaltySystemScreen';

import SupportScreen from '../screens/support/SupportScreen';
import SupportHelpScreen from '../screens/support/SupportHelpScreen';
import SupportContactScreen from '../screens/support/SupportContactScreen';

import AccountPendingScreen from '../screens/auth/AccountPendingScreen';
import OTPVerificationScreen from '../screens/auth/OTPVerificationScreen';
import RegisterWizardScreen from '../screens/auth/RegisterWizardScreen';

import StoreWizardScreen from '../screens/settings/StoreWizardScreen';
import StoreEditScreen from '../screens/settings/StoreEditScreen';
import StorePreviewScreen from '../screens/settings/StorePreviewScreen';
import StoreSetupWizardScreen from '../screens/settings/StoreSetupWizardScreen';

import AddressMapPickerScreen from '../screens/settings/AddressMapPickerScreen';
import VerificationDocumentsScreen from '../screens/settings/VerificationDocumentsScreen';
import ReportsSalesScreen from '../screens/analytics/ReportsSalesScreen';
import MessagesScreen from '../screens/support/MessagesScreen';
import ConfettiDemoScreen from '../screens/main/ConfettiDemoScreen';
import ReturnPolicyScreen from '../screens/settings/ReturnPolicyScreen';
import ModalScreen from '../screens/main/ModalScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F8F8" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Main Tabs */}
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />

        {/* Product Screens */}
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        <Stack.Screen name="ProductEdit" component={ProductEditScreen} />
        <Stack.Screen name="ProductCreateWizard" component={ProductCreateWizardScreen} />

        {/* Order Screens */}
        <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
        <Stack.Screen name="ScheduleDelivery" component={ScheduleDeliveryScreen} />
        <Stack.Screen name="OrdersList" component={OrdersListScreen} />
        <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
        <Stack.Screen name="OrderCommunication" component={OrderCommunicationScreen} />
        <Stack.Screen name="OrderDeliveryOTP" component={OrderDeliveryOTPScreen} />
        <Stack.Screen name="OrderInvoice" component={OrderInvoiceScreen} />

        {/* Delivery Screens */}
        <Stack.Screen name="Delivery" component={DeliveryScreen} />
        <Stack.Screen name="DeliveryBoys" component={DeliveryBoysScreen} />
        <Stack.Screen name="AddDeliveryBoy" component={AddDeliveryBoyScreen} />

        {/* Wallet Screens */}
        <Stack.Screen name="WalletPayout" component={WalletPayoutScreen} />
        <Stack.Screen name="TaxReport" component={TaxReportScreen} />

        {/* Analytics Screens */}
        <Stack.Screen name="AnalyticsDashboard" component={AnalyticsDashboardScreen} />
        <Stack.Screen name="SalesAnalytics" component={SalesAnalyticsScreen} />
        <Stack.Screen name="ProductsAnalytics" component={ProductsAnalyticsScreen} />
        <Stack.Screen name="CustomersAnalytics" component={CustomersAnalyticsScreen} />
        <Stack.Screen name="CustomerBehavior" component={CustomerBehaviorScreen} />
        <Stack.Screen name="CustomerSegmentation" component={CustomerSegmentationScreen} />

        {/* Settings Screens */}
        <Stack.Screen name="LowStockAlerts" component={LowStockAlertsScreen} />
        <Stack.Screen name="WorkingHours" component={WorkingHoursScreen} />
        <Stack.Screen name="PushCenter" component={PushCenterScreen} />

        {/* Product Management Screens */}
        <Stack.Screen name="BulkOperations" component={BulkOperationsScreen} />
        <Stack.Screen name="ApprovalWorkflow" component={ApprovalWorkflowScreen} />
        <Stack.Screen name="DynamicPricing" component={DynamicPricingScreen} />
        <Stack.Screen name="InventoryForecast" component={InventoryForecastScreen} />

        {/* Marketing Screens */}
        <Stack.Screen name="AutomatedCampaigns" component={AutomatedCampaignsScreen} />
        <Stack.Screen name="LoyaltySystem" component={LoyaltySystemScreen} />

        {/* Support Screens */}
        <Stack.Screen name="Support" component={SupportScreen} />
        <Stack.Screen name="SupportHelp" component={SupportHelpScreen} />
        <Stack.Screen name="SupportContact" component={SupportContactScreen} />

        {/* Auth Screens */}
        <Stack.Screen name="AccountPending" component={AccountPendingScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
        <Stack.Screen name="RegisterWizard" component={RegisterWizardScreen} />

        {/* Store Setup Screens */}
        <Stack.Screen name="StoreWizard" component={StoreWizardScreen} />
        <Stack.Screen name="StoreEdit" component={StoreEditScreen} />
        <Stack.Screen name="StorePreview" component={StorePreviewScreen} />
        <Stack.Screen name="StoreSetupWizard" component={StoreSetupWizardScreen} />

        {/* Other Screens */}
        <Stack.Screen name="AddressMapPicker" component={AddressMapPickerScreen} />
        <Stack.Screen name="VerificationDocuments" component={VerificationDocumentsScreen} />
        <Stack.Screen name="ReportsSales" component={ReportsSalesScreen} />
        <Stack.Screen name="Messages" component={MessagesScreen} />
        <Stack.Screen name="ConfettiDemo" component={ConfettiDemoScreen} />
        <Stack.Screen name="ReturnPolicy" component={ReturnPolicyScreen} />
        <Stack.Screen name="Modal" component={ModalScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
