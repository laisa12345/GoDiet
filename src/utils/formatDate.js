// src/utils/formatDate.js

/**
 * Fungsi untuk memformat string tanggal dari database (Supabase)
 * Menjadi format yang mudah dibaca manusia (Contoh: 22 Mei 2026)
 */
export const formatDate = (dateString) => {
  if (!dateString) return "-";
  
  const date = new Date(dateString);
  
  // Memeriksa apakah format tanggal valid
  if (isNaN(date.getTime())) return dateString;

  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('id-ID', options);
};