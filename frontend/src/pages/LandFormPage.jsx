// src/pages/LandFormPage.jsx
import LandForm from "./LandForm";

export default function LandFormPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Create / Modify Land Record</h1>
        <LandForm />
      </div>
    </main>
  );
}
