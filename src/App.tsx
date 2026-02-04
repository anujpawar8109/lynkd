// /**
//  * Main App Component
//  * Entry point for React Native CLI app
//  */
// import React from 'react';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { StyleSheet } from 'react-native';

// // Contexts
// import { ConfettiProvider } from './contexts/ConfettiContext';
// import { OrderProvider } from './contexts/OrderContext';
// import { ProductProvider } from './contexts/ProductContext';
// import { CustomerProvider } from './contexts/CustomerContext';
// import { NotificationProvider } from './contexts/NotificationContext';

// // Navigation
// import { RootNavigator } from './navigation';

// // Sample data
// import { ordersData } from './data/ordersData';

// export default function App() {
//   return (
//     <GestureHandlerRootView style={styles.container}>
//       <SafeAreaProvider>
//         <ConfettiProvider>
//           <OrderProvider initialOrders={ordersData}>
//             <ProductProvider>
//               <CustomerProvider>
//                 <NotificationProvider>
//                   <RootNavigator />
//                 </NotificationProvider>
//               </CustomerProvider>
//             </ProductProvider>
//           </OrderProvider>
//         </ConfettiProvider>
//       </SafeAreaProvider>
//     </GestureHandlerRootView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

import React from 'react'
import { Text, View } from 'react-native'

const App = () => {
  return (
    <View>
      <Text>App</Text>
    </View>
  )
}

export default App