import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useAppStore } from './store/useAppStore';
import { colors } from './theme/colors';
import { RoleScreen } from './screens/RoleScreen';
import { LoginScreen } from './screens/LoginScreen';
import { SignupScreen } from './screens/SignupScreen';
import { HomeScreen } from './screens/HomeScreen';
import { RoomScreen } from './screens/RoomScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { OrdersScreen } from './screens/OrdersScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { FaqScreen } from './screens/FaqScreen';
import { InfoScreen } from './screens/InfoScreen';
import { SellerCatalogScreen } from './screens/SellerCatalogScreen';
import { SellerFormScreen } from './screens/SellerFormScreen';
import { SellerLiveScreen } from './screens/SellerLiveScreen';
import { TabBar } from './screens/TabBar';
import { ModalHost } from './modals/ModalHost';

const TAB_SCREENS = new Set(['home', 'favorites', 'profile', 'orders', 'faq', 'info']);

export function MobileApp() {
  const screen = useAppStore((s) => s.screen);
  const showTab = TAB_SCREENS.has(screen);

  return (
    <View style={styles.wrap}>
      <View style={{ flex: 1 }}>
        {screen === 'role' && <RoleScreen />}
        {screen === 'login' && <LoginScreen />}
        {screen === 'signup' && <SignupScreen />}
        {screen === 'home' && <HomeScreen />}
        {screen === 'room' && <RoomScreen />}
        {screen === 'profile' && <ProfileScreen />}
        {screen === 'orders' && <OrdersScreen />}
        {screen === 'favorites' && <FavoritesScreen />}
        {screen === 'faq' && <FaqScreen />}
        {screen === 'info' && <InfoScreen />}
        {screen === 'sellerCatalog' && <SellerCatalogScreen />}
        {screen === 'sellerForm' && <SellerFormScreen />}
        {screen === 'sellerLive' && <SellerLiveScreen />}
      </View>
      {showTab && <TabBar />}
      <ModalHost />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
});
