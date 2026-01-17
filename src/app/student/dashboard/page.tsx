import { AttendanceTaker } from '@/components/student/AttendanceTaker';

export default function StudentDashboard() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-center items-start pt-10">
        <AttendanceTaker />
      </div>
    </div>
  );
}
