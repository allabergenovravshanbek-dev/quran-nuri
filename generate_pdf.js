const PDFDocument = require('pdfkit');
const fs = require('fs');

const doc = new PDFDocument();
doc.pipe(fs.createWriteStream('public/qaraqalpaq_tafsiri.pdf'));

doc.fontSize(25)
   .text("Qur'anı Kárim mánisleriniń awdarması", 100, 100, { align: 'center' });

doc.moveDown();
doc.fontSize(16)
   .text("Avtor: Shamsuddin Bahauddinov", { align: 'center' });

doc.moveDown(3);
doc.fontSize(14)
   .text("Bul fayl saytning test versiyasi ushin vaqtincha qoyilgan. Haqiqiy toliq PDF fayli tez kunda yuklanadi.", {
     align: 'center',
     width: 400
   });

doc.end();
