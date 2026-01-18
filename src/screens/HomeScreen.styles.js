import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  bodyBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    userSelect: 'all',
  },
  // Estilos para celulares (max-width: 843px)
  accionesCard: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: 300,
    height: 240,
    margin: 5,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 10,
    backgroundColor: '#fff',
    userSelect: 'none',
    shadowColor: '#000',
    shadowOffset: { width: 10, height: 10 },
    shadowOpacity: 0.7, // Ajustado de 0.7 para RN, puede variar
    shadowRadius: 10,
    elevation: 10, // Para Android
  },
  tituloAccion: {
    color: '#1b52b1',
    // fontFamily: 'Exo', // Necesitará carga de fuente
    fontSize: 36,
    fontWeight: '600',
    letterSpacing: 1,
    textAlign: 'center',
    margin: 0,
  },
  textoAccion: {
    color: '#1b52b1',
    // fontFamily: 'Exo', // Necesitará carga de fuente
    fontSize: 16,
    fontWeight: '400',
    letterSpacing: 1,
    textAlign: 'center',
    margin: 0,
  },
  imagenAccion: {
    display: 'flex',
    justifyContent: 'center',
    width: 'auto',
    height: 100,
    resizeMode: 'contain',
  },

  // Estilos para tablets (min-width: 843px and max-width: 1280px)
  // Aplicamos estos estilos condicionalmente en el componente o usando un hook
  // Esto es un ejemplo de cómo se estructuraría, la lógica de Dimensions se aplica en el componente
  contenedorTablet: {
    flexDirection: 'row',
  },
  accionesCardTablet: {
    height: 300,
    marginHorizontal: 20, // Simulando margin-right: 20px para acciones1 y margin-left: 20px para acciones2
  },

  // Estilos para monitores (min-width: 1280px)
  contenedorMonitor: {
    flexDirection: 'row',
  },
  accionesCardMonitor: {
    height: 300,
    marginHorizontal: 20, // Simulando margin-right: 20px para acciones1 y margin-left: 20px para acciones2
  },

  // Estilos del Modal (manteniendo la fidelidad)
  modalCustom: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalCustomDialog: {
    width: 300,
    maxWidth: '90%',
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  modalCustomContent: {
    padding: 10,
  },
  modalBody: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  modalLogoClave: {
    marginTop: 10,
    marginBottom: 0,
  },
  modalLogoImage: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  modalInputClave: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'center',
    marginVertical: 25, // Ajustado de 25px 0 20px 0
  },
  inputContainer: {
    position: 'relative',
    width: '90%',
    marginBottom: 10,
  },
  input: {
    width: '100%',
    height: 40, // Ajustado de 24px
    // fontFamily: 'Exo', // Necesitará carga de fuente
    fontSize: 16,
    fontWeight: '100',
    letterSpacing: 0.5,
    backgroundColor: 'transparent',
    color: '#000', // Color de texto por defecto a negro para mayor visibilidad
    textAlign: 'center',
    outline: 'none',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingRight: 40, // Espacio para el icono
  },
  toggleIcon: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: [{ translateY: -10 }],
    color: '#333',
    padding: 5,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 15,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  modalButtonAceptar: {
    backgroundColor: '#036e11',
  },
  modalButtonCancelar: {
    backgroundColor: '#b80606',
  },
  modalButtonText: {
    color: '#ffffff',
    fontSize: 12,
    // fontFamily: 'Exo', // Necesitará carga de fuente
  },
  // Hover effect for web
  cardHovered: {
    shadowColor: 'rgba(0,0,0,0)',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    transform: [{ translateX: 6 }, { translateY: 6 }],
  },
  // Header styles from vPacHead1.php (simulated)
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60, // Ajuste de altura según necesites
    backgroundColor: '#1b52b1', // Color de fondo del header
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    zIndex: 100, // Para que esté encima de todo
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
  },
  headerButton: {
    marginLeft: 15,
  },
  headerButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
