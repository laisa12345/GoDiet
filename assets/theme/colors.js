const colors = {
  black: (opacity = 1) => `rgba(33, 33, 33, ${opacity})`,
  white: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  green: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,
  lightGreen: (opacity = 1) => `rgba(165, 214, 167, ${opacity})`,
  grey: (opacity = 1) => `rgba(158, 158, 158, ${opacity})`,
  // ... pastikan semua warna ada di sini
};

export default colors;