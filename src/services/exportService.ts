import * as XLSX from 'xlsx';
import { ClassSession, Cadet, AttendanceRecord, SchoolUnitConfig } from '../types';

export class ExportService {
  /**
   * Generates a GENUINE .xlsx binary workbook (Requirement 18)
   */
  public static exportAttendanceToXLSX(
    classSession: ClassSession,
    cadets: Cadet[],
    records: AttendanceRecord[],
    config: SchoolUnitConfig
  ): void {
    const workbook = XLSX.utils.book_new();

    // Prepare Header Information
    const headerRows = [
      [config.unitName.toUpperCase()],
      [config.collegeName],
      [`OFFICIAL DIGITAL ATTENDANCE REGISTER`],
      [''],
      ['Date:', classSession.classDate, 'Time:', classSession.startTime, 'Duration:', `${classSession.durationHours} Hours`],
      ['Training Type:', classSession.trainingType, 'Year:', classSession.yearLevel, 'Location:', classSession.location],
      ['Topic:', classSession.topic, 'Instructor:', classSession.instructorName],
      ['Total Enrolled:', classSession.totalEnrolled, 'Present:', classSession.presentCount, 'Absent:', classSession.absentCount, 'Leave:', classSession.leaveCount],
      ['']
    ];

    // Table Columns
    const tableHeader = ['S.No.', 'Regimental Number', 'Rank', 'Cadet Full Name', 'Company', 'Blood Group', 'Attendance Status', 'Marked At'];

    // Table Data Rows
    const dataRows = cadets.map((cadet, index) => {
      const rec = records.find(r => r.cadetId === cadet.id);
      const status = rec ? rec.status : 'ABSENT';
      const markedAt = rec ? new Date(rec.markedAt).toLocaleTimeString() : 'N/A';
      return [
        index + 1,
        cadet.regimentalNo,
        cadet.rank,
        cadet.fullName,
        cadet.company,
        cadet.bloodGroup,
        status,
        markedAt
      ];
    });

    const fullSheetData = [...headerRows, tableHeader, ...dataRows];

    const worksheet = XLSX.utils.aoa_to_sheet(fullSheetData);

    // Apply auto-column width
    const colWidths = [
      { wch: 6 },  // S.No.
      { wch: 22 }, // Regimental No
      { wch: 8 },  // Rank
      { wch: 30 }, // Cadet Name
      { wch: 10 }, // Company
      { wch: 12 }, // Blood Group
      { wch: 18 }, // Status
      { wch: 15 }  // Marked At
    ];
    worksheet['!cols'] = colWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance Register');

    // Trigger binary file download
    const fileName = `${config.unitName.replace(/\s+/g, '_')}_Attendance_${classSession.classDate}_${classSession.yearLevel.replace(/\s+/g, '')}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  }

  /**
   * Generates a downloadable HTML Attendance Register document
   */
  public static downloadHTMLRegister(
    classSession: ClassSession,
    cadets: Cadet[],
    records: AttendanceRecord[],
    config: SchoolUnitConfig
  ): void {
    const tableRows = cadets.map((cadet, index) => {
      const rec = records.find(r => r.cadetId === cadet.id);
      const status = rec ? rec.status : 'ABSENT';
      const statusColor = status === 'PRESENT' ? '#15803d' : status === 'ABSENT' ? '#b91c1c' : '#b45309';
      return `
        <tr>
          <td style="border:1px solid #000; padding:6px; text-align:center;">${index + 1}</td>
          <td style="border:1px solid #000; padding:6px; font-weight:bold;">${cadet.regimentalNo}</td>
          <td style="border:1px solid #000; padding:6px;">${cadet.rank}</td>
          <td style="border:1px solid #000; padding:6px;">${cadet.fullName}</td>
          <td style="border:1px solid #000; padding:6px;">${cadet.company}</td>
          <td style="border:1px solid #000; padding:6px; text-align:center; font-weight:bold; color:${statusColor};">${status}</td>
        </tr>
      `;
    }).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Official Attendance Register — ${classSession.classDate}</title>
        <style>
          body { font-family: 'Times New Roman', serif; padding: 20px; color: #000; }
          .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
          .header h1 { margin: 0; font-size: 20px; }
          .header h2 { margin: 4px 0; font-size: 16px; }
          .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          th { border: 1px solid #000; background: #e2e8f0; padding: 8px; text-transform: uppercase; font-size: 12px; }
          .signatures { margin-top: 60px; display: flex; justify-content: space-between; }
          .sig-box { text-align: center; border-top: 1px solid #000; width: 30%; padding-top: 5px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${config.unitName.toUpperCase()}</h1>
          <h2>${config.collegeName}</h2>
          <h3>OFFICIAL DIGITAL ATTENDANCE REGISTER</h3>
        </div>
        <div class="meta-grid">
          <div><strong>Training Type:</strong> ${classSession.trainingType}</div>
          <div><strong>Date & Time:</strong> ${classSession.classDate} at ${classSession.startTime}</div>
          <div><strong>Topic:</strong> ${classSession.topic}</div>
          <div><strong>Year Level:</strong> ${classSession.yearLevel}</div>
          <div><strong>Instructor:</strong> ${classSession.instructorName}</div>
          <div><strong>Location:</strong> ${classSession.location}</div>
          <div><strong>Total Enrolled:</strong> ${classSession.totalEnrolled}</div>
          <div><strong>Present / Absent / Leave:</strong> ${classSession.presentCount} / ${classSession.absentCount} / ${classSession.leaveCount}</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Regimental No</th>
              <th>Rank</th>
              <th>Cadet Name</th>
              <th>Coy</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>
        <div class="signatures">
          <div class="sig-box">Senior Cadet / SUO</div>
          <div class="sig-box">Instructor In-charge</div>
          <div class="sig-box">ANO / Commanding Officer</div>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.unitName.replace(/\s+/g, '_')}_Register_${classSession.classDate}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
