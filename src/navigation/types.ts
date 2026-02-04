/**
 * Navigation type definitions for React Native CLI
 * Replaces expo-router navigation types
 */

export type RootStackParamList = {
  MainTabs: undefined;
  
  // Product screens
  ProductDetails: { id: string };
  ProductEdit: { id: string };
  ProductCreateWizard: undefined;
  
  // Order screens
  OrderTracking: { orderId: string };
  ScheduleDelivery: { orderId: string };
  OrderDetails: { id: string };
  OrderCommunication: { id: string };
  OrderDeliveryOTP: { id: string };
  OrderInvoice: { id: string };
  OrdersList: undefined;
  
  // Delivery screens
  Delivery: undefined;
  DeliveryBoys: undefined;
  AddDeliveryBoy: undefined;
  
  // Wallet screens
  Wallet: undefined;
  WalletPayout: undefined;
  TaxReport: undefined;
  
  // Analytics screens
  AnalyticsDashboard: undefined;
  SalesAnalytics: undefined;
  ProductsAnalytics: undefined;
  CustomersAnalytics: undefined;
  CustomerBehavior: undefined;
  CustomerSegmentation: undefined;
  
  // Settings screens
  LowStockAlerts: undefined;
  WorkingHours: undefined;
  PushCenter: undefined;
  
  // Product management
  BulkOperations: undefined;
  ApprovalWorkflow: undefined;
  DynamicPricing: undefined;
  InventoryForecast: undefined;
  
  // Marketing
  AutomatedCampaigns: undefined;
  LoyaltySystem: undefined;
  
  // Support
  Support: undefined;
  SupportHelp: undefined;
  SupportContact: undefined;
  
  // Auth screens
  AccountPending: undefined;
  OTPVerification: { phone?: string };
  RegisterWizard: undefined;
  
  // Store setup
  StoreWizard: undefined;
  StoreEdit: undefined;
  StorePreview: undefined;
  StoreSetupWizard: undefined;
  
  // Other
  AddressMapPicker: undefined;
  VerificationDocuments: undefined;
  ReportsSales: undefined;
  Messages: undefined;
  ConfettiDemo: undefined;
  ReturnPolicy: undefined;
  Modal: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Store: { filter?: string } | undefined;
  Wallet: undefined;
  Profile: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
