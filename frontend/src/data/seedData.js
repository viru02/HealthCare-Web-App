export const seedData = {
  courses: [
    { id: 'CRS-001', name: 'MS OFFICE', duration: 45, fees: 10000, discount: 2000, status: 'Active' },
    { id: 'CRS-002', name: 'Full Stack Development', duration: 180, fees: 65000, discount: 5000, status: 'Active' },
  ],
  counsellors: [
    { id: 'CON-001', name: 'Amit Sharma', email: 'amit@example.com', phone: '9876543210', specialization: 'Full Stack', status: 'Active' },
    { id: 'CON-002', name: 'Priya Mehta', email: 'priya@example.com', phone: '9876501234', specialization: 'Office Automation', status: 'Active' },
  ],
  enquiries: [
    { id: 'ENQ12584', date: '2025-05-28', mobile: '9876543210', email: 'rahul@example.com', studentName: 'Rahul Verma', qualification: 'BCA', college: 'Hemchand College', passingYear: '2025', workingStatus: 'Fresher', experience: '0', counsellorId: 'CON-001', courseId: 'CRS-002', source: 'Website', batchSchedule: 'Weekday', batchTime: 'Evening', officeComment: 'Interested in weekend batch. Call after 2 PM.', status: 'Open' }
  ],
  followUps: [
    { id: 'FUP-001', enquiryId: 'ENQ12584', dateTime: '2025-05-28T11:30', type: 'Phone Call', status: 'Completed', priority: 'Medium', notes: 'Spoke with student. Interested in Full Stack Development course.', nextAction: 'Share course details on WhatsApp.', counsellorId: 'CON-001' }
  ],
  settings: { instituteName: 'EduCore Admission CRM', supportPhone: '+91 12345 67890', version: '1.0.0' }
};
