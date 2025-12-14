// Generador de PDF para Lista de Asistencia (cliente)
// Requiere: npm install jspdf jspdf-autotable
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export function generarPdfLista(lista, detallesTutorados = [], actividad = null) {
  const doc = new jsPDF('p', 'mm', 'a4');
  const marginLeft = 18;
  const pageWidth = doc.internal.pageSize.getWidth();

  // Encabezado
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('Lista de Asistencia', pageWidth / 2, 20, { align: 'center' });

  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');

  // Datos generales
  const startY = 28;
  doc.text(`ID Lista: ${lista.idListaAsistencia || ''}`, marginLeft, startY);
  doc.text(`Fecha: ${lista.fecha || ''}`, marginLeft + 80, startY);
  doc.text(`Semana: ${lista.semana || ''}`, marginLeft, startY + 6);
  doc.text(`Periodo: ${lista.periodo || ''}`, marginLeft + 80, startY + 6);
  doc.text(`Tutor: ${lista.nombreTutor || ''}`, marginLeft, startY + 12);
  if (actividad && actividad.nombreActividad) {
    doc.text(`Actividad: ${actividad.nombreActividad}`, marginLeft, startY + 18);
  }

  // Tabla de tutorados
  const tableY = startY + 28;

  const columns = [
    { header: '#', dataKey: 'index' },
    { header: 'Número Control', dataKey: 'numControlTutorado' },
    { header: 'Nombre', dataKey: 'nombreTutorado' },
    { header: 'Asistencia', dataKey: 'asistencia' }
  ];

  const rows = (detallesTutorados || []).map((d, i) => ({
    index: i + 1,
    numControlTutorado: d.numControlTutorado || '',
    nombreTutorado: d.nombreTutorado || '',
    asistencia: d.asistencia ? 'X' : ''
  }));

  autoTable(doc, {
    startY: tableY,
    head: [columns.map(c => c.header)],
    body: rows.map(r => [r.index, r.numControlTutorado, r.nombreTutorado, r.asistencia]),
    styles: { fontSize: 10 },
    headStyles: { fillColor: [22, 160, 133], textColor: 255 },
    theme: 'grid',
    margin: { left: marginLeft, right: marginLeft }
  });

  // Pie de página: firma
  const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 20 : tableY + (rows.length * 6) + 20;
  doc.text('__________________________________', marginLeft, finalY);
  doc.text('Firma del tutor', marginLeft, finalY + 6);

  // Nombre archivo
  const safeFecha = (lista.fecha || '').replace(/[:\/\s]/g, '-');
  const fileName = `Lista_${lista.idListaAsistencia || 'NA'}_${safeFecha || ''}.pdf`;
  doc.save(fileName);
}

export default generarPdfLista;
