// src/utils/formatNumber.js

/**
 * Fungsi untuk memformat angka (misal: 10000 menjadi 10.000 atau 10k)
 * Sesuaikan dengan kebutuhan tampilan aplikasi GoDiet Anda
 */
export const formatNumber = (num) => {
  if (!num && num !== 0) return "0";
  
  // Mengubah angka menjadi format ribuan menggunakan standar lokal Indonesia
  return Number(num).toLocaleString("id-ID");
};