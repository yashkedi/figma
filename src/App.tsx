import { CourseNameInput } from './components/CourseNameInput';

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[400px]">
        <CourseNameInput placeholder="Course Name" />
      </div>
    </div>
  );
}
