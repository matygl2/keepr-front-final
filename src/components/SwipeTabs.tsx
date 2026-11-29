// Deslizar a la izquierda o a la derecha para cambiar de pestaña, en el orden de la barra
// y sin pasar por Scan. El orden y las pantallas donde el gesto vale entero están en
// utils/tabOrder.ts.
import { useRouter, type Href } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Directions, Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-worklets';
import { FULL_SCREEN_SWIPE, getNextTab, tabPath } from '../utils/tabOrder';

interface Props {
  routeName: string;
  children: React.ReactNode;
}

function useTabSwipe(routeName: string) {
  const router = useRouter();

  return useMemo(() => {
    const go = (step: 1 | -1) => {
      const next = getNextTab(routeName, step);
      if (next) router.navigate(tabPath(next) as Href);
    };

    const toNext = Gesture.Fling()
      .direction(Directions.LEFT)
      .onStart(() => {
        runOnJS(go)(1);
      });

    const toPrevious = Gesture.Fling()
      .direction(Directions.RIGHT)
      .onStart(() => {
        runOnJS(go)(-1);
      });

    return Gesture.Race(toNext, toPrevious);
  }, [routeName, router]);
}

// Envuelve una pestaña entera. Solo actúa en las de FULL_SCREEN_SWIPE (Home y Profile);
// el resto pasa sin cambios.
export default function SwipeTabs({ routeName, children }: Props) {
  const swipe = useTabSwipe(routeName);

  if (!FULL_SCREEN_SWIPE.includes(routeName)) {
    return <>{children}</>;
  }

  return (
    <GestureDetector gesture={swipe}>
      <View style={styles.fill} collapsable={false}>
        {children}
      </View>
    </GestureDetector>
  );
}

// Envuelve solo una parte de la pantalla: la cabecera de Map. Ahí el resto del contenido ya
// usa gestos horizontales y un deslizamiento rápido sobre el mapa cambiaría de pestaña sin
// querer, así que el gesto vale únicamente sobre esta zona.
export function SwipeZone({ routeName, children }: Props) {
  const swipe = useTabSwipe(routeName);

  return (
    <GestureDetector gesture={swipe}>
      <View collapsable={false}>{children}</View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
