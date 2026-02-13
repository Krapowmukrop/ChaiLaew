// types.ts
export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string;
  imageUrl: string;    // เพิ่มฟิลด์รูปภาพ
  date: string;        // วันที่บันทึก
  releaseDate: string; // วันที่หนังฉาย/วันที่ดู
}