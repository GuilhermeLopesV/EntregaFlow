import { useLayoutEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

const DURACAO = 220;


export default function TransicaoTelas({ tela, renderTela }) {
 
  const opacidades = useRef({}).current;
  function opacidade(nome) {
    if (!opacidades[nome]) opacidades[nome] = new Animated.Value(1);
    return opacidades[nome];
  }

  const [estado, setEstado] = useState({ atual: tela, anterior: null });

 
  if (tela !== estado.atual) {
    setEstado({ atual: tela, anterior: estado.atual });
  }

  useLayoutEffect(() => {
    if (!estado.anterior) return undefined;

   
    opacidade(estado.anterior).setValue(1);

    const valor = opacidade(estado.atual);
    valor.setValue(0);

    const animacao = Animated.timing(valor, {
      toValue: 1,
      duration: DURACAO,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    });

    animacao.start(({ finished }) => {
      if (finished) {
        setEstado((e) =>
          e.atual === estado.atual ? { atual: e.atual, anterior: null } : e
        );
      }
    });

    return () => animacao.stop();
  }, [estado.atual, estado.anterior]);


  const camadas = estado.anterior
    ? [estado.anterior, estado.atual]
    : [estado.atual];

  return (
    <View style={styles.raiz}>
      {camadas.map((nome) => (
        <Animated.View
          key={nome}
          style={[StyleSheet.absoluteFill, { opacity: opacidade(nome) }]}
          pointerEvents={nome === estado.atual ? 'auto' : 'none'}
        >
          {renderTela(nome)}
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  raiz: {
    flex: 1,
    backgroundColor: '#F6F8F6',
  },
});