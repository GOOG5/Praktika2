import { Text, StyleSheet } from 'react-native';

const Footer = ({ copyright }) => {
  return (
    <Text style={styles.copytext}>{copyright}</Text>
  );
};

const styles = StyleSheet.create({
  copytext: {
    fontSize: 14,
    color: '#990fc7ff',
    textAlign: 'center',
    marginTop: 220,
  },
});

export default Footer;