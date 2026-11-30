import { computed, ref } from 'vue';
import type { catalogo as Producto } from '@/data/catalogo';

//Recibe la lista de los productos
export function useFiltro(productos: Producto[]) {
  const grupoSeleccionado = ref('Todos');//Guarda el grupo elegido
  const grupos = [...new Set(productos.map((producto) => producto.grupo))];//map saca solo el nombre del grupo y new set elimina los repetidos

  function filtrarPorGrupo(grupo: string) {
    if (grupo === 'Todos') return productos;

    return productos.filter((producto) => producto.grupo === grupo);
  }

  const productosFiltrados = computed(() => filtrarPorGrupo(grupoSeleccionado.value));

  return { grupoSeleccionado, grupos, productosFiltrados };
}